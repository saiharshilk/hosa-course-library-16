"use client";

import { useEffect, useState } from "react";
import { api } from "./api";

/* The player profile, saved on this device and copied to the course API (anonymous id, no accounts yet). */

export interface Look {
  glasses: "none" | "round" | "square";
  cap: "none" | "surgical" | "bouffant";
  capColor: string;
  stethoscope: boolean;
  badge: string; // badge stripe colour
}

export const DEFAULT_LOOK: Look = { glasses: "none", cap: "none", capColor: "#a9d8e6", stethoscope: false, badge: "#c9403a" };
export const SCRUB_COLORS = ["#7fb8e6", "#a6e3d3", "#f6a6a6", "#c9bff0", "#fbe38a", "#ffb27a", "#8fd0c0", "#9fd6e8"];
export const CAP_COLORS = ["#a9d8e6", "#a6e3d3", "#f6a6a6", "#fbe38a", "#c9bff0", "#fbfaf5"];
export const BADGE_COLORS = ["#c9403a", "#1f2a3d", "#2f8f7a", "#7a5cc9"];

export function lookOf(p?: Partial<Look> | null): Look {
  const l = { ...DEFAULT_LOOK, ...(p ?? {}) };
  if (!["none", "round", "square"].includes(l.glasses)) l.glasses = "none";
  if (!["none", "surgical", "bouffant"].includes(l.cap)) l.cap = "none";
  l.stethoscope = !!l.stethoscope;
  return l;
}

export interface Profile {
  name: string;
  partner?: string;
  color: string; // scrubs colour
  level: string; // id from hosa-config LEVELS
  event: string; // event slug
  look?: Partial<Look>;
}

const KEY = "hosa.profile.v1";
const subs = new Set<() => void>();
let copied = false; // a profile saved before the API existed is copied once per page load

export function loadProfile(): Profile | null {
  if (typeof window === "undefined") return null;
  try {
    return JSON.parse(localStorage.getItem(KEY) ?? "null");
  } catch {
    return null;
  }
}

export function saveProfile(p: Profile) {
  localStorage.setItem(KEY, JSON.stringify(p));
  subs.forEach((f) => f());
  api.saveProfile(p);
}

export function useProfile() {
  const [profile, setProfile] = useState<Profile | null>(null);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const f = () => setProfile(loadProfile());
    f();
    const local = loadProfile();
    if (local && !copied) {
      copied = true;
      api.saveProfile(local);
    }
    // eslint-disable-next-line react-hooks/set-state-in-effect -- reads localStorage once after mount
    setReady(true);
    subs.add(f);
    window.addEventListener("storage", f);
    return () => {
      subs.delete(f);
      window.removeEventListener("storage", f);
    };
  }, []);
  return { profile, ready };
}

export const partnerColorOf = (c: string) => (c === "#a6e3d3" ? "#f6a6a6" : "#a6e3d3");
