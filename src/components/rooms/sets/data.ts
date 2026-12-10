import type { RoomId } from "@/lib/rooms";
import type { RoomData } from "../types";
import skills from "./skills.data";
import exam from "./exam.data";
import ward from "./ward.data";
import buzz from "./buzz.data";
import nook from "./nook.data";
import supply from "./supply.data";
import library from "./library.data";
import trophy from "./trophy.data";

/** Spots, collision boxes and hosts for every room (no three.js here). */
export const ROOM_DATA: Record<RoomId, RoomData> = { skills, exam, ward, buzz, nook, supply, library, trophy };
