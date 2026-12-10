import type { RoomData } from "../types";

/* Supply Room. Floor props (world AABBs):
   shelf A x -5.6..-1.6 z -4.55..-3.65 | shelf B x -1.3..1.7 same z | host (-0.6,-2.7)
   crash cart x 4.25..5.35 z -1.4..-0.65 | linen cart x 6.8..7.6 z 0.55..1.85
   sharps cabinet x 6.93..7.85 z -4.5..-3.6 | stacked boxes x 5.45..6.55 z -4.35..-3.65
   labelled drawers x -7.95..-7.05 z -2.25..0.65 | plant (-6.9,-3.9) r.4 */
const data: RoomData = {
  spots: [
    { id: "shelves", label: "the supply shelves", stand: [-3.6, -2.6], partner: [-2.4, -2.6], face: Math.PI, r: 0.5, color: "#a6e3d3", cam: { pos: [-3.6, 3.2, 1.6], look: [-3.6, 1.4, -3.2] } },
    { id: "crash", label: "the crash cart", stand: [4.8, 0.6], partner: [5.9, 0.6], face: Math.PI, r: 0.5, color: "#a6e3d3", cam: { pos: [4.8, 3, 4.6], look: [4.8, 1, -0.4] } },
  ],
  boxes: [
    [-5.7, -4.6, -1.5, -3.55], // shelf A
    [-1.4, -4.6, 1.8, -3.55], // shelf B
    [-1.05, -3.2, -0.15, -2.2], // host
    [4.2, -1.5, 5.4, -0.6], // crash cart
    [6.7, 0.45, 7.7, 1.95], // linen cart
    [6.85, -4.6, 8, -3.5], // sharps cabinet
    [5.35, -4.45, 6.65, -3.55], // boxes
    [-8, -2.35, -7.0, 0.75], // drawers
    [-7.4, -4.4, -6.4, -3.4], // plant
  ],
  host: { pos: [-0.6, 0, -2.7], scale: 1.3, costume: "scrubs", color: "#9fd6e8", head: 1.9, name: "Lab tech" },
  wall: ["#f3f8f6", "#a6e3d3"],
};
export default data;
