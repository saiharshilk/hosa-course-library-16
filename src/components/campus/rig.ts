/* Scroll -> camera. The landing writes `rig.f` (a float chapter index); the canvas reads it every
   frame, so scrolling never re-renders React. Each shot is art-directed: low angles, foreground
   props, the subject placed clear of the panel that shares the screen. */

export type ShotV = [number, number, number];
export interface Shot {
  name: string;
  pos: ShotV;
  look: ShotV;
  /** shift the subject sideways on wide screens (fraction of width, + moves it right) */
  sx: number;
  /** lift the subject on wide screens (fraction of height, + moves it up) */
  dy?: number;
  /** on phones, pull the camera back by this much and lift the subject (fraction of height) */
  m: number;
  my: number;
  fov?: number;
}

export const SHOTS: Shot[] = [
  { name: "campus", pos: [44, 34, 60], look: [-0.5, -0.5, -1.5], sx: 0.03, dy: 0.2, m: 1.25, my: 0.2 },
  { name: "exam hall", pos: [-5.4, 5.6, 6.4], look: [-11.6, 0.1, -5.1], sx: -0.1, m: 1.5, my: 0.2 },
  { name: "skills lab", pos: [12.6, 4.4, 3.8], look: [8.0, 0.3, -5.4], sx: 0.18, m: 1.55, my: 0.2 },
  { name: "library", pos: [-11.5, 11, 9.5], look: [0.2, 0.4, -4.2], sx: -0.2, m: 1.5, my: 0.22 },
  { name: "entrance", pos: [4.8, 1.6, 6.0], look: [-0.8, 1.25, -1.4], sx: 0.14, m: 1.45, my: 0.16 },
  { name: "campus from the back", pos: [-56, 50, 34], look: [0.5, -1, -2.5], sx: 0, dy: 0.08, m: 1.3, my: 0.18 },
];

export const rig = {
  /** 0 = hero, 1 = Round One, ... 5 = footer */
  f: 0,
  reduced: false,
};
