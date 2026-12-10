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
  /** true when no guideline file was converted yet */
  placeholder?: boolean;
}

const placeholder = (slug: string, name: string): HosaEvent => ({
  slug,
  name,
  category: "Health Science",
  teamSize: "Check the guidelines",
  summary: "The guideline file for this event hasn't been converted yet. Checklists will appear once it is.", // TODO(content)
  roundOne: { questions: 50, minutes: 60, notes: "Placeholder. Check the official guidelines." },
  roundTwo: { notes: "Placeholder. Check the official guidelines." },
  awardThreshold: "Check the official guidelines",
  testTopics: [],
  skills: [],
  placeholder: true,
});

export const EVENTS: HosaEvent[] = [
  biotechnology,
  clinicalLab,
  cpr,
  emt,
  genetics,
  placeholder("life-support-skills", "Life Support Skills"),
  medicalAssisting,
  placeholder("nursing-assisting", "Nursing Assisting"),
  occupationalTherapy,
  personalCare,
  phlebotomy,
  physicalTherapy,
  respiratoryTherapy,
  sportsMedicine,
  surgicalTech,
  placeholder("veterinary-science", "Veterinary Science"),
] as HosaEvent[];

export const eventBySlug = (s: string) => EVENTS.find((e) => e.slug === s) ?? EVENTS[2];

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
