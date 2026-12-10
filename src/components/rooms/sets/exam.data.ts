import type { RoomData } from "../types";

const COLS = [-5.4, -2.7, 2.7, 5.4];
/* Exam Hall. Two rows of four student desks (row 1 centre z -1.2, row 2 centre z 1.7), proctor's
   desk at the back, proctor beside it. Quick desk = row 1 x -2.7, full desk = row 1 x 2.7. */
const data: RoomData = {
  spots: [
    { id: "quick", label: "the quick-test desk", stand: [-2.7, 0.3], partner: [-1.5, 0.3], face: Math.PI, r: 0.6, color: "#9fd6e8", cam: { pos: [-2.7, 3, 4.3], look: [-2.7, 1, -1.5] } },
    { id: "full", label: "the full-exam desk", stand: [2.7, 0.3], partner: [1.5, 0.3], face: Math.PI, r: 0.6, color: "#9fd6e8", cam: { pos: [2.7, 3, 4.3], look: [2.7, 1, -1.5] } },
    { id: "proctor", label: "the proctor's desk", stand: [0, -1.55], partner: [1.3, -1.55], face: Math.PI, r: 0.6, color: "#9fd6e8", cam: { pos: [0, 3, 2.45], look: [0, 1, -2.8] } },
  ],
  boxes: [
    ...COLS.map((x): [number, number, number, number] => [x - 0.75, -1.65, x + 0.75, -0.3]),
    ...COLS.map((x): [number, number, number, number] => [x - 0.75, 1.25, x + 0.75, 2.6]),
    [-1.1, -3.5, 1.1, -2.5], // proctor's desk
    [-8, -3.9, -7.4, -2.1], // bookshelf (left wall)
    [-7.7, -1.8, -6.5, -0.6], // plant left
    [6.6, -4.2, 7.8, -3.0], // plant back right
    [7.2, -1.3, 7.8, -0.7], // water cooler
  ],
  host: { pos: [2.1, 0, -3.1], scale: 1.3, costume: "coach", color: "#a6e3d3", head: 1.9, name: "Proctor" },
  wall: ["#f3f8f6", "#9fd6e8"],
};
export default data;
