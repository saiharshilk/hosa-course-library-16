import type { ComponentType } from "react";
import type { Costume } from "../world/Character";

/* Shared shapes for every walk-in room. Each room lives in two files:
     sets/<id>.data.ts  spots, collision boxes and the host (no three.js, safe for the UI)
     sets/<id>.tsx      the 3D set (props), default export */

/** collision box on the floor: [x0, z0, x1, z1] */
export type Box = [number, number, number, number];

export interface Spot {
  id: string;
  label: string; // "the exam table"
  stand: [number, number]; // where you stand (x, z)
  partner: [number, number]; // where your partner stands
  face: number; // yaw while standing there (0 = facing +z, toward the camera; PI = facing the back wall)
  r: number; // how close counts as arriving
  color: string;
  cam: { pos: [number, number, number]; look: [number, number, number] };
}

export interface RoomData {
  spots: Spot[];
  boxes: Box[];
  host: { pos: [number, number, number]; scale: number; costume: Costume; color: string; head: number; name: string };
  /** wall colour and the wayfinding stripe colour */
  wall: [string, string];
}

export type Reaction = { kind: "yes" | "no"; at: number } | null;

export type SetComponent = ComponentType<{ buzzAt?: number }>;

/* the room shell every set sits in */
export const ROOM = { x0: -8, x1: 8, z0: -4.6, z1: 6.4, h: 5.6 };
/** where you can walk */
export const BOUNDS: Box = [-7.4, -4.1, 7.4, 5.9];
export const SPAWN: [number, number] = [0, 5.0];
