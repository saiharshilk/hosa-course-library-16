import type { RoomData } from "../types";

/* Terminology Buzzer. Three podiums at z -1.3 (x -2.4, 0, 2.4); you stand behind the middle one,
   your partner behind the left one. Scoreboard on the back wall, audience chairs at the sides. */
const chairs = [-6.5, -5.3, 5.3, 6.5].flatMap((x) => [0.7, 1.9].map((z): [number, number, number, number] => [x - 0.35, z - 0.4, x + 0.35, z + 0.4]));
const data: RoomData = {
  spots: [{ id: "podium", label: "the buzzer podium", stand: [0, -0.35], partner: [-2.4, -0.35], face: Math.PI, r: 0.6, color: "#ffb27a", cam: { pos: [0, 3, 3.6], look: [0, 1.2, -2] } }],
  boxes: [
    [-2.95, -1.7, -1.85, -0.9],
    [-0.55, -1.7, 0.55, -0.9],
    [1.85, -1.7, 2.95, -0.9],
    [-7.3, -4.7, -6.3, -3.85], // speaker left
    [6.3, -4.7, 7.3, -3.85], // speaker right
    [-7.55, -3.45, -6.45, -2.35], // plant
    [6.7, -3.6, 7.5, -2.8], // water cooler
    ...chairs,
  ],
  host: { pos: [-4.9, 0, -2.4], scale: 1.3, costume: "labcoat", color: "#a6e3d3", head: 1.9, name: "Quiz host" },
  wall: ["#f3f8f6", "#ffb27a"],
};
export default data;
