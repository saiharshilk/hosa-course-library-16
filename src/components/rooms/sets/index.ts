import type { RoomId } from "@/lib/rooms";
import type { SetComponent } from "../types";
import Skills from "./skills";
import Exam from "./exam";
import Ward from "./ward";
import Buzz from "./buzz";
import Nook from "./nook";
import Supply from "./supply";
import Library from "./library";
import Trophy from "./trophy";

/** The 3D set for every room. */
export const SETS: Record<RoomId, SetComponent> = { skills: Skills, exam: Exam, ward: Ward, buzz: Buzz, nook: Nook, supply: Supply, library: Library, trophy: Trophy };
