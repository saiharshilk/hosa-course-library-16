/* Shapes for the practice content. Everything in src/lib/mock is PLACEHOLDER practice content
   written for this app, not official HOSA test items. // TODO(backend): load from the question bank. */

export type Topic = "body-systems" | "infection-control" | "vital-signs" | "medical-math" | "safety" | "legal-ethics" | "terminology" | "event";

export interface Question {
  id: string;
  /** a Topic for mock questions; an objective id of the event for course questions */
  topic: string;
  /** event slug when the question belongs to one event, else undefined (general health science) */
  event?: string;
  q: string;
  options: [string, string, string, string];
  answer: 0 | 1 | 2 | 3;
  why: string;
}

export interface Term {
  term: string; // "brady-" or "tachycardia" or "NPO"
  kind: "prefix" | "suffix" | "root" | "word" | "abbreviation";
  meaning: string;
}

export interface Equipment {
  id: string;
  name: string;
  what: string; // what it is / what it's for, one sentence
  shelf: "ppe" | "vitals" | "wound" | "airway" | "lab" | "mobility" | "linen" | "misc";
}

export const TOPICS: { id: Topic; name: string }[] = [
  { id: "body-systems", name: "Body systems" },
  { id: "infection-control", name: "Infection control" },
  { id: "vital-signs", name: "Vital signs" },
  { id: "medical-math", name: "Medical math" },
  { id: "safety", name: "Safety" },
  { id: "legal-ethics", name: "Legal and ethical" },
];
