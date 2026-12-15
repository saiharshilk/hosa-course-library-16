"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { roomById, type RoomId } from "@/lib/rooms";

const Vignette = dynamic(() => import("./Vignette"), { ssr: false });

function hasWebGL() {
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}

/** A clinic room rendered live in a header. Mounts only once it scrolls into view, holds still
    for reduced motion, and leaves the plain colour band when WebGL is missing. The canvas is
    decorative (aria-hidden); the caption names the room in text. */
export function RoomVignette({ room, className = "", caption = true, tone = "field" }: { room: RoomId; className?: string; caption?: boolean; tone?: "field" | "linen" }) {
  const box = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<{ show: boolean; still: boolean }>({ show: false, still: false });
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const el = box.current;
    if (!el || !hasWebGL()) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches || navigator.maxTouchPoints > 0;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setState({ show: true, still });
          io.disconnect();
        }
      },
      { rootMargin: "120px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const r = roomById(room);
  return (
    <div ref={box} className={`relative ${className}`}>
      {/* framed like a photograph pinned to the form: inset, clean edges, a hairline */}
      <div aria-hidden className={`absolute inset-3 overflow-hidden rounded-[10px] ring-1 transition-opacity duration-700 sm:inset-5 lg:inset-y-8 lg:left-0 lg:right-8 ${tone === "field" ? "bg-[#0b4a46] ring-linen/15" : "bg-paper ring-ink/10"} ${ready ? "opacity-100" : "opacity-0"}`}>
        {state.show && <Vignette room={room} drift={!state.still} onReady={() => setReady(true)} />}
      </div>
      {caption && (
        <p className={`absolute bottom-6 right-6 flex items-center sm:bottom-8 sm:right-8 lg:bottom-11 lg:right-11 gap-2 rounded-[4px] px-2.5 py-1 text-[12.5px] ${tone === "field" ? "bg-field text-linen/85" : "bg-linen text-muted"}`}>
          <span className={`h-2 w-2 rounded-[1px] ${tone === "field" ? "bg-sun" : "bg-field"}`} aria-hidden />
          <span>
            {r.name}, from the{" "}
            <Link href={r.href} className={`underline decoration-1 underline-offset-2 ${tone === "field" ? "hover:text-linen" : "hover:text-ink"}`}>
              clinic tour
            </Link>
          </span>
        </p>
      )}
    </div>
  );
}
