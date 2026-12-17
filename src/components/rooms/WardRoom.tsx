"use client";

const stamp = () => Date.now();

import { useState } from "react";
import { WalkShell } from "./WalkShell";
import type { Reaction } from "./types";
import { BTN, Choice, SheetHead, Sticker } from "@/components/ui";
import { bandOf } from "@/lib/hosa-config";
import { useProfile } from "@/lib/profile";
import { saveAttempt } from "@/lib/progress";
import { shuffle, type Question } from "@/lib/practice";
import { api, useCourse } from "@/lib/api";

const KEY = "hosa.missed";

function loadMissed(): Question[] {
  try {
    const v = JSON.parse(localStorage.getItem(KEY) ?? "[]");
    return Array.isArray(v) ? v : [];
  } catch {
    return [];
  }
}
function storeMissed(m: Question[]) {
  localStorage.setItem(KEY, JSON.stringify(m.slice(-100)));
}

export function WardRoom() {
  const { profile } = useProfile();
  const [missed, setMissed] = useState<Question[]>([]);
  const [spot, setSpot] = useState<string | null>(null);
  const [line, setLine] = useState<string | null>(null);
  const [reaction, setReaction] = useState<Reaction>(null);

  const addMissed = (q: Question) =>
    setMissed((m) => {
      const n = [...m.filter((x) => x.id !== q.id), q];
      storeMissed(n);
      return n;
    });
  const dropMissed = (id: string) =>
    setMissed((m) => {
      const n = m.filter((x) => x.id !== id);
      storeMissed(n);
      return n;
    });
  const clearMissed = () => {
    storeMissed([]);
    setMissed([]);
  };

  const says = line ?? (spot === "bed" ? "Pick a topic and we will do ten." : spot === "charts" ? "These are the ones that got away. Let us fix them." : "Morning rounds. Take the bed for a drill, or check the chart rack.");

  return (
    <WalkShell
      room="ward"
      says={says}
      reaction={reaction}
      hint={<div>Walk to the patient bed for a ten-question drill, or the chart rack to review what you missed.</div>}
      onArrive={(id) => {
        setMissed(loadMissed());
        setSpot(id);
        setLine(null);
      }}
      onLeave={() => {
        setSpot(null);
        setLine(null);
      }}
    >
      {(at, leave) =>
        at === "bed" ? (
          <Bed event={profile?.event} leave={leave} say={setLine} onAnswer={(q, ok) => {
            setReaction({ kind: ok ? "yes" : "no", at: stamp() });
            if (!ok) addMissed(q);
          }} />
        ) : (
          <Charts missed={missed} leave={leave} say={setLine} onRight={(q) => {
            setReaction({ kind: "yes", at: stamp() });
            dropMissed(q.id);
          }} onWrong={() => setReaction({ kind: "no", at: stamp() })} onClear={clearMissed} />
        )
      }
    </WalkShell>
  );
}

type Say = (s: string | null) => void;

function Bed({ event, leave, say, onAnswer }: { event?: string; leave: () => void; say: Say; onAnswer: (q: Question, ok: boolean) => void }) {
  const course = useCourse(event ?? "");
  const fromCourse = course.status === "ready";
  const topics = fromCourse ? course.info!.topics : [];
  const [topic, setTopic] = useState<string | null>(null);
  const [qs, setQs] = useState<Question[]>([]);
  const [i, setI] = useState(0);
  const [right, setRight] = useState(0);

  const pick = (t: string) => {
    setTopic(t);
    setQs(shuffle(course.questions.filter((q) => q.topic === t)).slice(0, 10));
    setI(0);
    setRight(0);
    say(null);
  };
  const name = topics.find((t) => t.id === topic)?.name ?? "";

  if (!topic) {
    return (
      <div>
        <SheetHead title="Patient bed" sub="Pick a topic for a ten-question drill" onBack={leave} />
        {!fromCourse && <p className="text-[14.5px] font-semibold">{course.status === "loading" ? "Loading the question bank." : "The question bank couldn't be loaded. Check your connection and reload the page."}</p>}
        <div className="grid gap-2 sm:grid-cols-2">
          {topics.map((t) => (
            <button key={t.id} type="button" onClick={() => pick(t.id)} className="rounded-[8px] border border-line bg-white px-3 py-2 text-left text-[14.5px] font-semibold">
              {t.name}
            </button>
          ))}
        </div>
        <p className="mt-3 text-[12.5px] font-semibold text-muted">Questions from your event&apos;s course, not official HOSA test items.</p>
      </div>
    );
  }

  if (qs.length === 0) {
    return (
      <div>
        <SheetHead title={name} onBack={leave} />
        <p className="text-[14.5px] font-semibold">No questions for this topic are loaded yet.</p>
        <button type="button" className={`${BTN.secondary} mt-3`} onClick={() => setTopic(null)}>
          Pick another topic
        </button>
      </div>
    );
  }

  if (i >= qs.length) {
    const band = bandOf(right / qs.length);
    return (
      <div>
        <SheetHead title={name} onBack={leave} />
        <Sticker color={band.color}>
          {right} of {qs.length}
        </Sticker>
        <p className="mt-3 text-[14.5px] font-semibold">{band.label}. Anything you missed is waiting at the chart rack.</p>
        <div className="mt-3 flex flex-wrap gap-2">
          <button type="button" className={BTN.primary} onClick={() => pick(topic)}>
            Another ten
          </button>
          <button type="button" className={BTN.secondary} onClick={() => setTopic(null)}>
            Pick another topic
          </button>
        </div>
      </div>
    );
  }

  const q = qs[i];
  return (
    <div>
      <SheetHead title={name} sub={`Question ${i + 1} of ${qs.length}`} onBack={leave} />
      <Choice
        key={q.id + i}
        q={q.q}
        options={q.options}
        answer={q.answer}
        why={q.why}
        onDone={(ok) => {
          const total = right + (ok ? 1 : 0);
          onAnswer(q, ok);
          if (fromCourse && event) api.answers(event, [{ id: q.id, correct: ok }]);
          setRight(total);
          setI(i + 1);
          if (i + 1 >= qs.length) {
            saveAttempt({ kind: "drill", event: event ?? "general", label: name, got: total, of: qs.length });
            say(`${total} of ${qs.length} on ${name.toLowerCase()}.`);
          }
        }}
      />
    </div>
  );
}

function Charts({ missed, leave, say, onRight, onWrong, onClear }: { missed: Question[]; leave: () => void; say: Say; onRight: (q: Question) => void; onWrong: () => void; onClear: () => void }) {
  const [quiz, setQuiz] = useState<Question[] | null>(null);
  const [i, setI] = useState(0);

  if (quiz) {
    if (i >= quiz.length) {
      return (
        <div>
          <SheetHead title="Chart rack" onBack={leave} />
          <p className="text-[14.5px] font-semibold">That is the stack. Anything you got right is off the rack.</p>
          <button type="button" className={`${BTN.secondary} mt-3`} onClick={() => { setQuiz(null); say(null); }}>
            Back to the list
          </button>
        </div>
      );
    }
    const q = quiz[i];
    return (
      <div>
        <SheetHead title="Chart rack" sub={`Retry ${i + 1} of ${quiz.length}`} onBack={leave} />
        <Choice key={q.id + i} q={q.q} options={q.options} answer={q.answer} why={q.why} onDone={(ok) => { if (ok) onRight(q); else onWrong(); setI(i + 1); }} />
      </div>
    );
  }

  return (
    <div>
      <SheetHead title="Chart rack" sub="Questions you missed" onBack={leave} />
      {missed.length === 0 ? (
        <p className="text-[14px] font-semibold text-ink/70">Nothing missed yet. Run a drill at the patient bed and the tricky ones land here.</p>
      ) : (
        <>
          <ul className="grid gap-2">
            {missed.map((q) => (
              <li key={q.id} className="rounded-[8px] border border-line bg-white px-3 py-2 text-[13.5px] font-medium">
                <b>{q.q}</b>
                <div className="mt-0.5">Answer: {q.options[q.answer]}</div>
                <div className="text-ink/65">{q.why}</div>
              </li>
            ))}
          </ul>
          <div className="mt-3 flex flex-wrap gap-2">
            <button type="button" className={BTN.primary} onClick={() => { setQuiz(shuffle(missed)); setI(0); }}>
              Quiz me on these
            </button>
            <button type="button" className={BTN.soft} onClick={onClear}>
              Clear the rack
            </button>
          </div>
        </>
      )}
    </div>
  );
}
