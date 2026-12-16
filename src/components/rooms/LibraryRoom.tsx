"use client";

import { useState } from "react";
import Link from "next/link";
import { WalkShell } from "./WalkShell";
import { BTN, CARD, SheetHead, Sticker } from "@/components/ui";
import { EVENTS, eventBySlug, type HosaEvent } from "@/lib/hosa-config";
import { saveProfile, useProfile } from "@/lib/profile";
import resources from "../../../data/events.json";

interface Res {
  slug: string;
  resources: { title: string; url: string }[];
}
const RES = resources as Res[];

export function LibraryRoom() {
  const [says, setSays] = useState<React.ReactNode>("Welcome in. Everything about your event is on these shelves.");
  const [talking, setTalking] = useState(false);
  const say = (t: React.ReactNode) => {
    setSays(t);
    setTalking(true);
    setTimeout(() => setTalking(false), 1600);
  };
  return (
    <WalkShell
      room="library"
      says={says}
      talking={talking}
      hint="Event shelf: the format and skills for each event. Chapter rack: study links for yours."
      onArrive={(id) => say(id === "events" ? "Pick an event to see how both rounds work." : "Here's the reading for your event.")}
      onLeave={() => say("Happy studying.")}
    >
      {(at, leave) => (at === "events" ? <Events onBack={leave} say={say} /> : <Chapters onBack={leave} />)}
    </WalkShell>
  );
}

function Events({ onBack, say }: { onBack: () => void; say: (t: React.ReactNode) => void }) {
  const { profile } = useProfile();
  const [picked, setPicked] = useState<string | null>(null);
  const slug = picked ?? profile?.event ?? EVENTS[0].slug;
  const ev = eventBySlug(slug);
  const mine = profile?.event === ev.slug;

  return (
    <div>
      <SheetHead title="Event shelf" sub="Summarized from the guidelines. The official PDF on hosa.org is the source of truth." onBack={onBack} />
      <div className="mb-3 flex flex-wrap gap-1.5">
        {EVENTS.map((e) => (
          <button key={e.slug} type="button" onClick={() => setPicked(e.slug)} aria-pressed={e.slug === ev.slug} className={`${BTN.soft} ${e.slug === ev.slug ? "!bg-sky" : ""} ${e.placeholder ? "opacity-70" : ""}`}>
            {e.name}
          </button>
        ))}
      </div>
      <Detail ev={ev} />
      <div className="mt-3 flex flex-wrap items-center gap-2">
        {profile ? (
          <button
            type="button"
            className={BTN.primary}
            disabled={mine}
            onClick={() => {
              saveProfile({ ...profile, event: ev.slug });
              say(`${ev.name} is your event now.`);
            }}
          >
            {mine ? "This is your event" : "Practise this event"}
          </button>
        ) : (
          <Link href="/start" className={BTN.primary}>
            Set up your profile first
          </Link>
        )}
      </div>
    </div>
  );
}

function Detail({ ev }: { ev: HosaEvent }) {
  return (
    <div className={`${CARD} p-3.5`}>
      <div className="flex flex-wrap items-center gap-2">
        <h3 className="display text-[18px]">{ev.name}</h3>
        {ev.placeholder && <Sticker color="#fbe38a" tilt={2} className="!text-[12px]">no rating sheets yet</Sticker>}
      </div>
      <p className="mt-1 text-[12.5px] font-semibold text-muted">
        {ev.category} · Team size: {ev.teamSize}
      </p>
      <p className="mt-2 text-[14px] font-medium">{ev.summary}</p>
      <dl className="mt-3 grid gap-2 text-[13.5px]">
        <Row k="Round One">
          {ev.roundOne.questions ?? "?"} questions, {ev.roundOne.minutes ?? "?"} minutes. {ev.roundOne.notes}
        </Row>
        <Row k="Round Two">{ev.roundTwo.notes}</Row>
        <Row k="Award threshold">{ev.awardThreshold}</Row>
      </dl>
      <h4 className="mt-3 text-[14px] font-semibold">Skills</h4>
      {ev.skills.length ? (
        <ul className="mt-1 grid gap-1 text-[13.5px] font-medium">
          {ev.skills.map((s) => (
            <li key={s.id} className="flex justify-between gap-3">
              <span>{s.name}</span>
              <span className="shrink-0 tabular-nums text-ink/60">
                {s.totalPoints} pts{s.minutes ? `, ${s.minutes} min` : ""}
              </span>
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-1 text-[13.5px] font-semibold text-ink/60">No skill list yet for this event.</p>
      )}
    </div>
  );
}

function Row({ k, children }: { k: string; children: React.ReactNode }) {
  return (
    <div>
      <dt className="text-[12px] font-semibold uppercase text-ink/50">{k}</dt>
      <dd className="font-medium">{children}</dd>
    </div>
  );
}

function Chapters({ onBack }: { onBack: () => void }) {
  const { profile } = useProfile();
  const ev = eventBySlug(profile?.event ?? EVENTS[0].slug);
  const links = RES.find((r) => r.slug === ev.slug)?.resources ?? [];
  return (
    <div>
      <SheetHead title="Chapter rack" sub={`Study material for ${ev.name}. Pick a different event on the event shelf.`} onBack={onBack} />
      <h3 className="text-[14px] font-semibold">Test topics</h3>
      {ev.testTopics.length ? (
        <ul className="mt-1 grid list-disc gap-0.5 pl-5 text-[13.5px] font-medium">
          {ev.testTopics.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
      ) : (
        <p className="mt-1 text-[13.5px] font-semibold text-ink/60">The topic list isn&apos;t in yet for this event.</p>
      )}
      <h3 className="mt-3 text-[14px] font-semibold">Links</h3>
      {links.length ? (
        <ul className="mt-1 grid gap-1.5">
          {links.map((l) => (
            <li key={l.url}>
              <a href={l.url} target="_blank" rel="noopener noreferrer" className="block rounded-[8px] border border-line bg-white px-3 py-1.5 text-[13.5px] font-medium underline-offset-2 hover:underline">
                {l.title}
              </a>
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-1 text-[13.5px] font-semibold text-ink/60">No links saved for this event yet.</p>
      )}
      <p className="mt-3 text-[12.5px] font-semibold text-muted">Guidelines here are summarized. The official PDF on hosa.org is the source of truth.</p>
    </div>
  );
}
