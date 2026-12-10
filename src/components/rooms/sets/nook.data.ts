import type { RoomData } from "../types";

/* Flashcard Nook. Floor props (world AABBs):
   sofa x -7.9..-6.8 z -0.5..2.0 | beanbags (-5.6,1.7) r.55, (-5.7,-0.6) r.55 | card table (-3.2,0.6) r.5
   skeleton (-7,-3.5) | bookcase x 7.2..7.9 z -2.4..0.5 | plants (7,1.6), (1.8,-3.9) r.4 | host (-2,-3.1) */
const data: RoomData = {
  spots: [
    { id: "terms", label: "the term board", stand: [-4.2, -2.9], partner: [-3.2, -2.9], face: Math.PI, r: 0.5, color: "#c9bff0", cam: { pos: [-4.2, 3.2, 1.3], look: [-4.2, 1.9, -3.4] } },
    { id: "steps", label: "the steps board", stand: [4.2, -2.9], partner: [5.2, -2.9], face: Math.PI, r: 0.5, color: "#c9bff0", cam: { pos: [4.2, 3.2, 1.3], look: [4.2, 1.9, -3.4] } },
  ],
  boxes: [
    [-8, -0.6, -6.7, 2.1], // sofa
    [-6.2, 1.1, -5.0, 2.3], // beanbag
    [-6.3, -1.2, -5.1, 0.0], // beanbag
    [-3.75, 0.05, -2.65, 1.15], // card table
    [-7.5, -4.0, -6.5, -3.0], // skeleton
    [7.1, -2.5, 8, 0.6], // bookcase
    [6.55, 1.15, 7.45, 2.05], // plant
    [1.35, -4.35, 2.25, -3.45], // plant
    [-2.45, -3.5, -1.55, -2.7], // host
  ],
  host: { pos: [-2.0, 0, -3.1], scale: 1.3, costume: "coach", color: "#c9bff0", head: 1.9, name: "Study buddy" },
  wall: ["#f3f8f6", "#c9bff0"],
};
export default data;
