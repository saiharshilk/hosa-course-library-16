import type { RoomData } from "../types";

/* Trophy Room. Floor props (world AABBs):
   trophy case x -6.1..-2.7 z -4.55..-3.65 | coach's desk x 4.2..6.2 z -2.65..-1.75 | desk chair x 4.65..5.75 z -3.6..-3.0
   podium x -6.4..-4.0 z 0.4..1.2 | plants (-7,-3.9) (7,-3.9) (-7,2) r.4 | host (6.9,-0.8) */
const data: RoomData = {
  spots: [
    { id: "case", label: "the trophy case", stand: [-4.4, -2.7], partner: [-3.2, -2.7], face: Math.PI, r: 0.5, color: "#f7c948", cam: { pos: [-4.4, 3.2, 1.4], look: [-4.4, 1.6, -3.4] } },
    { id: "wall", label: "the score wall", stand: [1.2, -2.7], partner: [2.4, -2.7], face: Math.PI, r: 0.5, color: "#f7c948", cam: { pos: [1.2, 3.2, 1.4], look: [1.2, 2.0, -3.4] } },
    { id: "coach", label: "the coach's desk", stand: [5.2, -0.7], partner: [4.0, -0.7], face: Math.PI, r: 0.5, color: "#f7c948", cam: { pos: [5.2, 3, 3.3], look: [5.2, 1, -1.7] } },
  ],
  boxes: [
    [-6.2, -4.6, -2.6, -3.55], // trophy case
    [4.1, -2.75, 6.3, -1.65], // coach's desk
    [4.65, -3.7, 5.75, -2.9], // desk chair
    [-6.5, 0.3, -3.9, 1.3], // podium
    [-7.4, -4.4, -6.6, -3.4], // plant
    [6.5, -4.4, 7.4, -3.4], // plant
    [-7.4, 1.5, -6.5, 2.5], // plant
    [6.4, -1.3, 7.4, -0.3], // host
  ],
  host: { pos: [6.9, 0, -0.8], scale: 1.3, costume: "coach", color: "#f7c948", head: 1.9, name: "Coach" },
  wall: ["#f3f8f6", "#f7c948"],
};
export default data;
