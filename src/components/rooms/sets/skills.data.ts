import type { RoomData } from "../types";

/* Skills Lab. Exam table (-2.2,-2.2) with curtain behind, tray stand, supply cart (3.2,-2.2),
   evaluator's desk (5.6,-2.95) with the evaluator standing beside it. */
const data: RoomData = {
  spots: [
    { id: "cart", label: "the supply cart", stand: [3.2, -1.0], partner: [4.2, -1.0], face: Math.PI, r: 0.6, color: "#f6a6a6", cam: { pos: [3.2, 3, 3.0], look: [3.2, 1, -2] } },
    { id: "table", label: "the exam table", stand: [-2.2, -0.95], partner: [-1.3, -0.95], face: Math.PI, r: 0.6, color: "#f6a6a6", cam: { pos: [-2.2, 3, 3.05], look: [-2.2, 1, -2] } },
    { id: "desk", label: "the evaluator's desk", stand: [5.6, -1.5], partner: [6.8, -1.5], face: Math.PI, r: 0.6, color: "#f6a6a6", cam: { pos: [5.6, 3, 2.5], look: [5.6, 1, -2.4] } },
  ],
  boxes: [
    [-3.4, -2.75, -1.0, -1.65], // exam table
    [-5.2, -3.9, 0, -3.4], // privacy curtain (hangs from y 0.45; blocks the strip behind the table)
    [-0.75, -2.3, 0.05, -1.7], // tray stand
    [2.55, -2.65, 3.85, -1.75], // supply cart
    [4.6, -3.5, 6.6, -2.4], // evaluator's desk
    [-7.2, -4.1, -6.6, -3.5], // sharps bin
    [-7.3, -2.55, -6.5, -1.85], // weight scale
    [-7.7, -0.8, -6.5, 0.4], // plant left
    [6.5, 0.0, 7.9, 1.4], // plant right
  ],
  host: { pos: [7.1, 0, -3.3], scale: 1.3, costume: "labcoat", color: "#a6e3d3", head: 1.9, name: "Evaluator" },
  wall: ["#f3f8f6", "#f6a6a6"],
};
export default data;
