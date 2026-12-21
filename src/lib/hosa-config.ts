/* Everything official-ish lives here, so it's easy to check and change.
   Event facts and skill checklists are read from data/events/*.json, which were extracted
   from each event's 2026-2027 HOSA guidelines (data/guidelines/). Verify against the PDFs. */

import biotechnology from "../../data/events/biotechnology.json";
import clinicalLab from "../../data/events/clinical-laboratory-science.json";
import cpr from "../../data/events/cpr-first-aid.json";
import emt from "../../data/events/emergency-medical-technician.json";
import genetics from "../../data/events/genetics.json";
import medicalAssisting from "../../data/events/medical-assisting.json";
import occupationalTherapy from "../../data/events/occupational-therapy.json";
import personalCare from "../../data/events/personal-care.json";
import phlebotomy from "../../data/events/phlebotomy.json";
import physicalTherapy from "../../data/events/physical-therapy.json";
import respiratoryTherapy from "../../data/events/respiratory-therapy.json";
import sportsMedicine from "../../data/events/sports-medicine.json";
import surgicalTech from "../../data/events/surgical-technologist.json";
// Every finished course in the course library, written by scripts/sync-course-events.mjs at each deploy.
import courseEvents from "../../data/course-events.json";

export interface Step {
  text: string;
  points: number;
  critical: boolean;
  judgeNote: string;
}
export interface Skill {
  id: string;
  code: string;
  name: string;
  minutes: number | null;
  equipment: string[];
  scenario: string;
  steps: Step[];
  totalPoints: number;
}
export interface HosaEvent {
  slug: string;
  name: string;
  category: string;
  teamSize: string;
  summary: string;
  roundOne: { questions: number | null; minutes: number | null; notes: string };
  roundTwo: { notes: string };
  awardThreshold: string;
  testTopics: string[];
  skills: Skill[];
  /** true when the event's guidelines and rating sheets aren't in the app yet (its course may still be ready) */
  placeholder?: boolean;
}

const placeholder = (slug: string, name: string): HosaEvent => ({
  slug,
  name,
  category: "Health Science",
  teamSize: "Check the guidelines",
  summary: "Its course, written practice and drills are ready. The event's guidelines and rating sheets aren't in the app yet, so there are no skills to practise.", // TODO(content)
  roundOne: { questions: 50, minutes: 60, notes: "Assumed 50 questions in 60 minutes. Check the official guidelines." },
  roundTwo: { notes: "Not in the app yet. Check the official guidelines." },
  awardThreshold: "Check the official guidelines",
  testTopics: [],
  skills: [],
  placeholder: true,
});

/** Events with rating sheets extracted from their guidelines. */
const SHEET_EVENTS = [biotechnology, clinicalLab, cpr, emt, genetics, medicalAssisting, occupationalTherapy, personalCare, phlebotomy, physicalTherapy, respiratoryTherapy, sportsMedicine, surgicalTech] as HosaEvent[];

/** Every event with rating sheets or a finished course, by name. A course without rating sheets gets a placeholder entry. */
export const EVENTS: HosaEvent[] = [
  ...SHEET_EVENTS,
  ...courseEvents.filter((c) => !SHEET_EVENTS.some((e) => e.slug === c.slug)).map((c) => placeholder(c.slug, c.name)),
].sort((a, b) => a.name.localeCompare(b.name));

export const eventBySlug = (s: string) => EVENTS.find((e) => e.slug === s) ?? EVENTS.find((e) => e.slug === "cpr-first-aid") ?? EVENTS[0];

/** Competition levels. // TODO(content): confirm the names your chapter uses. */
export const LEVELS = [
  { id: "regional", name: "Regional" },
  { id: "state", name: "State" },
  { id: "ilc", name: "ILC" },
] as const;
export type LevelId = (typeof LEVELS)[number]["id"];

/** Round Two: a skill counts as "cleared" at this share of its points (from the guidelines' final scoring rule). */
export const PASS_SHARE = 0.7;

/** Score bands for the checklist screen. Labels are ours, not HOSA's. */
export const BANDS = [
  { min: 0.9, label: "Excellent", color: "#1e6b66" },
  { min: 0.7, label: "Cleared", color: "#e8b04a" },
  { min: 0, label: "Keep practising", color: "#cc4436" },
];
export const bandOf = (share: number) => BANDS.find((b) => share >= b.min)!;

/** Every piece of equipment named on a rating sheet, once each (case-insensitive). */
export const EQUIPMENT_NAMES: string[] = (() => {
  const seen = new Map<string, string>();
  for (const e of EVENTS) for (const s of e.skills) for (const n of s.equipment) if (!seen.has(n.trim().toLowerCase())) seen.set(n.trim().toLowerCase(), n.trim());
  return [...seen.values()];
})();
