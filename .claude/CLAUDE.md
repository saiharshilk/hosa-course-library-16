# HOSA practice app: project rules

This folder will hold a HOSA (Health Occupations Students of America) practice web app for high schoolers. It is the medical sibling of Verdict, a DECA practice app. The look is the same family (cream paper, ink outlines, sticker shadows, a walkable cel-shaded 3D world), re-skinned for a clinic and hospital instead of a business office.

Read these before writing UI or 3D:
- `.claude/design/medical-style.md`: the HOSA look. It wins over everything else.
- `.claude/design/verdict-style-reference.md`: the full Verdict spec (tokens, components, 3D kit, motion, copy). Use it for anything medical-style.md doesn't cover. Where it says "DECA", "judge", "case" or "business", read the medical equivalent.
- `ROOMS.md` (project root): what each room is about, its spots and its 3D models. The owner fills this in. Never invent room content that contradicts it.

## Stack
Next.js (App Router) + TypeScript + Tailwind CSS v4 + motion/react + three + @react-three/fiber. Fonts via next/font/google: Archivo (variable, wdth axis).

## Hard rules
1. **No clipping, ever.** No prop may pass through a wall, door frame, desk, bed or another prop. Shelves and cabinets are built open with contents sized to fit. Before calling a room done, run a bounding-box overlap check over the scene (see verdict-style-reference.md section 5.7).
2. **Thin outlines, slim models.** Outline width capped at 1.5x with distance. Bean body capsule radius 0.25. Feet on the floor.
3. **Walking up to a spot starts the activity.** No extra button. "Step back" and the Lobby pill must always work without a refresh.
4. **Characters never walk through furniture.** Every prop has a collision box; keep them in sync when props move.
5. **Don't invent official HOSA data.** Event names, rubric points, time limits, checklists and test items come from `src/lib/hosa-config.ts` and the owner's data. Use clearly marked placeholders until then.
6. **No medical advice.** Everything is framed as competition practice.
7. **Not affiliated.** Don't use the HOSA logo or official colours. Footer line: "An independent study tool, not affiliated with or endorsed by HOSA-Future Health Professionals."
8. **Copy voice:** sentence case, second person, short, warm, a little playful. No emojis in UI, no exclamation storms.
9. **Rejected looks:** cold glass, frosted panels, dark dashboards, planets, stock photos, gradients as decoration, generic SaaS cards.
10. Phones first: low-poly geometry, dpr capped at 1.75, touch thumb-stick.
