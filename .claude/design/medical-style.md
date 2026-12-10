# HOSA medical style

Same bones as Verdict (see verdict-style-reference.md), different clothes. Verdict feels like a cosy business office; HOSA should feel like a bright, friendly teaching hospital: clean, calm, mint and clinical blue, with a touch of red-cross red for action. It should still feel drawn and toy-like, never sterile or scary. No blood, needles in skin, or gore.

## 1. Palette (replaces Verdict's accents; keep the token names)

| Token | Hex | Use |
|---|---|---|
| `--ink` | `#1f2a3d` | Cool navy ink: all outlines, text, hard shadows, 3D outline colour |
| `--cream` | `#fbfaf5` | Paper. Slightly cooler than Verdict's cream, like clean linen |
| `--mint` | `#a6e3d3` | Main clinical colour: scrubs, curtains, "correct", partner online |
| `--sky` (was lilac) | `#a9d8e6` | Clinical blue: overlays, study nook, secondary cards |
| `--butter` | `#fbe38a` | Highlights, first level, warm callouts |
| `--blush` | `#f6a6a6` | Soft red-cross pink: "needs review", score screen |
| `--coral` (primary CTA) | `#c9403a` | Red-cross red for buttons with cream text (passes AA). Use `#d9463f` for non-text accents |
| `--steel` | `#c0c6cf` | Chrome for IV poles, bed rails, instrument trays |

Sky behind 3D: `linear-gradient(180deg, #d6f3ea 0%, #fbfaf5 40%, #dbeefa 78%, #e7f6f1 100%)`.

Floors: pale sage vinyl `#dfe9df` with faint tile lines `#cddbd0` (instead of wood). Walls: `#f3f8f6`. Baseboard: `#a6e3d3`. A coloured stripe at hand height along corridor walls in each room's colour (like real hospital wayfinding lines).

## 2. Type, lines, shadows, motion
Unchanged from Verdict (Archivo widened display, 3 / 2.5 / 2 px ink borders, hard offset shadows 3–7 px, spring motion). Only the ink is navy.

## 3. Characters (keep the bean, change the costume)
- **You and your partner:** scrubs top in your colour (body capsule), a V-neck in cream (small flattened cone or two thin boxes at the collar), an ink lanyard with a cream badge. Right hand holds a clipboard (`#fbe38a` board, cream sheet) instead of Verdict's briefcase.
- **Evaluator (judge equivalent):** cream lab coat over the bean (a slightly wider open capsule shell, `line 0.03`), stethoscope torus round the neck, reading glasses (reuse JudgeBits), clipboard. Scale 1.3.
- **Coach / nurse educator:** mint scrubs, stethoscope, a small watch.
- **Patient (scenarios):** bean in a `#a9d8e6` gown sitting on the exam table or bed. Calm face; same bean eyes.
- Stethoscope goes where Verdict's collar torus sits (y 0.28 on the body).

## 4. Medical prop kit (all from the P primitive, low poly, thin outlines)
Exam table, hospital bed with rails, privacy curtain on a ceiling track, IV pole with a bag, crash cart with drawers and a red stripe, wall first-aid box with red cross, anatomy poster (simple heart / lungs shapes), skeleton on a stand, ECG monitor (navy screen, mint zig-zag; use it for timers and scores), BP cuff on the wall, weight scale, microscope, medicine cabinet, sanitiser dispenser, wheelchair, nurses' station desk, X-ray light box, eye chart, exit sign, wall clock, plants in white pots.

Each prop gets a collision box. Each sits in its own space with clearance (see the no-clipping rules).

## 5. Lobby
A hospital corridor instead of a school hall: same 8-door layout (x = −11.55 … 11.55, 3.3 apart), doors have a narrow window strip instead of a porthole, a room sign above each (icon + name), a wayfinding stripe along the wall, a nurses' station at one end, chairs and a water cooler in the gaps. Plants only where they fit (about 1.6 wide clearance).

## 6. Copy swaps
judge → evaluator · case → scenario · roleplay → skill station / scenario · courtroom → exam room · "the judge is listening" → "Your evaluator is watching. Talk them through each step." · Keep the warm, short, second-person voice.

## 7. What each room is
Defined by the owner in `ROOMS.md`. Use the spot / model lists there literally.
