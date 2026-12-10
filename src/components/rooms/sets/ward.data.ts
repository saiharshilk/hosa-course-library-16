import type { RoomData } from "../types";

/* Rounds Ward. Bed A (patient) at x -4.7, bed B at x -1.9, both heads to the back wall; monitor
   between; IV pole beside bed A; curtain at x -0.7; chart rack (3.2,-4.3); counter at the right. */
const data: RoomData = {
  spots: [
    { id: "bed", label: "the patient bed", stand: [-4.7, -1.5], partner: [-3.3, -1.5], face: Math.PI, r: 0.6, color: "#fbe38a", cam: { pos: [-4.7, 3, 2.5], look: [-4.7, 1, -2.5] } },
    { id: "charts", label: "the chart rack", stand: [3.2, -3.2], partner: [2.1, -3.2], face: Math.PI, r: 0.6, color: "#fbe38a", cam: { pos: [3.2, 3, 0.8], look: [3.2, 1, -4] } },
  ],
  boxes: [
    [-5.35, -4.7, -4.05, -2.2], // bed A
    [-2.55, -4.7, -1.25, -2.2], // bed B
    [-3.7, -4.2, -2.95, -3.6], // bedside monitor
    [-6.25, -3.6, -5.45, -2.8], // IV pole
    [-0.85, -4.5, -0.55, -1.8], // privacy curtain
    [-7.5, -0.6, -6.5, 0.45], // wheelchair
    [2.25, -4.7, 4.15, -4.0], // chart rack
    [4.65, -4.7, 7.15, -3.8], // counter
    [6.6, -3.0, 7.8, -1.8], // plant
    [7.2, -0.2, 8.0, 1.2], // bench
  ],
  host: { pos: [5.9, 0, -3.1], scale: 1.3, costume: "coach", color: "#a6e3d3", head: 1.9, name: "Coach" },
  wall: ["#f3f8f6", "#fbe38a"],
};
export default data;
