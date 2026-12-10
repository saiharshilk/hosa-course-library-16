# Master prompt

How to use it:
1. Fill in `ROOMS.md` (what each room is about, its spots and its models).
2. Optionally fill in the three blanks below.
3. Open Claude Code in `C:\HOSA` and paste everything inside the box.

Claude Code reads `.claude/CLAUDE.md` automatically, which points it to the design specs.

```text
Build the frontend for a HOSA practice web app in this folder. Frontend only. The backend and official content come later, so use typed mock data with clearly marked placeholder hooks.

READ FIRST, IN THIS ORDER, AND FOLLOW THEM EXACTLY:
1. .claude/CLAUDE.md (project rules)
2. .claude/design/medical-style.md (the HOSA look; it wins over everything else)
3. .claude/design/verdict-style-reference.md (full component, 3D and motion spec to copy, re-skinned as medical)
4. ROOMS.md (what each room is about, its spots and its 3D models; build these literally)

WHAT IT IS: a playful, cel-shaded, walk-in 3D practice world for high-school HOSA competitors. It looks like a bright, friendly teaching hospital drawn as a toy diorama: linen-cream paper UI, navy ink outlines, hard sticker shadows, mint and clinical blue, red-cross red for buttons. It must not look like a dashboard, a SaaS template, cold glass, or a stock-photo medical site.

STACK: Next.js App Router, TypeScript, Tailwind CSS v4, motion/react, three, @react-three/fiber. Archivo via next/font/google with the wdth axis.

BUILD ORDER:
1. Design tokens in globals.css (palette from medical-style.md), fonts, paper grain, focus and reduced-motion rules.
2. 3D kit: toon.ts (3-band gradient, thin capped inverted-hull outline), P.tsx primitive, the bean Character in scrubs with lanyard and clipboard, the Evaluator in a lab coat with stethoscope and glasses.
3. Shared UI: BTN and CARD constants, sticker headline, speech bubble, WalkShell, partner pill, level picker, timer, flip flashcard, checklist score form.
4. Landing (sticker hero + "Start practicing"), onboarding (name, partner, look, level), and the /world hospital corridor with one door per room from ROOMS.md.
5. Every room from ROOMS.md as a walk-in room: full-screen 3D stage with the listed models, host bubble, header pills, "Walk to X" hint card, and each spot's activity sliding up as a bottom sheet when you arrive. "Step back" and the Lobby pill always work.
6. Mock data in src/lib/mock/*.ts and one config file src/lib/hosa-config.ts for events, levels, time limits, checklists and rubric bands. Mark hooks with // TODO(backend).

QUALITY BAR:
- No clipping: run a bounding-box overlap check over each room's scene and fix every prop that passes through another, a wall or a door frame before calling it done.
- Collision boxes for every prop; characters never walk through furniture.
- Thin outlines, slim models, feet on the floor.
- Works on a phone (thumb-stick, low poly, dpr ≤ 1.75) and with keyboard (WASD, Enter at doors, visible focus).
- Take screenshots of the lobby and each room and critique them before finishing.

MY EXTRA SPECS (optional):
- Levels I compete at: ___ (for example Regional, State, ILC)
- My events: ___
- Anything else about the style: ___

DELIVER: a runnable project (npm run dev) with the landing, onboarding, corridor and every room from ROOMS.md working end to end on mock data, then a short list of what is mocked and what I need to supply.
```
