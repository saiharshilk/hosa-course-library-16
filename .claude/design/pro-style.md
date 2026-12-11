# Rounds: professional look (December 2026)

Supersedes the sticker/cartoon look in medical-style.md for the landing page and the study app. The owner asked for something professional, not gamified, and further from Verdict. The 3D clinic stays as an optional side mode, restyled as a soft clay architectural model.

## The idea

HOSA Round Two is scored on a rating sheet: numbered steps, points per step, a total, a 70% mark. The rating sheet is the most characteristic object in this world, so it is the design's anchor. The landing hero is a live rating sheet that fills in; the app is built from the same parts (step rows, point columns, totals, a clock). Everything else stays quiet.

Feel: a well-made clinical-education tool. Calm, exact, confident. Closer to a medical journal and a good hospital form than to a game or a SaaS dashboard.

## Colour

| Token | Hex | Use |
|---|---|---|
| paper | #F6F8F7 | page background (cool clinical white, a hint of green) |
| surface | #FFFFFF | sheets, panels |
| ink | #0E2B2F | text, rules, primary button (deep scrub-teal black) |
| teal | #1E6B66 | brand, links, ticked steps, focus |
| mint | #DCEFEA | ticked-row fill, selected states, soft bands |
| line | #D3DCDA | hairlines and borders |
| muted | #5B7275 | secondary text |
| signal | #CC4436 | critical steps, clock under a minute, wrong answers. Sparingly. |
| amber | #E8B04A | "cleared" band, one highlight at most per screen |

No gradients as decoration. No dark mode in this pass.

## Type

- Display: **Newsreader** (variable, opsz axis), weights 400 to 500, used large with tight leading (1.0 to 1.08) and slight negative tracking. Journal voice. Never bold-italic accents, never one coloured word.
- UI and body: **IBM Plex Sans** 400/500/600. The language of forms and documentation. Tabular numbers (`tabular-nums`) for every point, score and clock.
- Scale (px): 13 / 15 / 17 / 21 / 28 / 40 / 56 / 76. Body 15 to 17, line-height 1.55, measure under 70ch.
- Labels are sentence case, never all caps, no tracked-out eyebrows, no middle-dot meta strings, no arrows appended to buttons.

## Shape and depth

- Radius: 6px for controls, 10px for panels, 2px for checkboxes. Not one radius on everything.
- Borders: 1px `line`. Emphasis by weight of type and fill, not by shadows.
- Shadow: only on floating things (menus, the hero sheet): `0 1px 2px rgba(14,43,47,.06), 0 12px 32px -12px rgba(14,43,47,.18)`.
- No hard offset "sticker" shadows, no 3px ink borders, no tilted stickers, no emojis.

## Components

- Primary button: ink fill, paper text, 6px radius, 40px tall, 15px/500. Secondary: white with 1px line border. Quiet: text button in teal.
- Step row (the core unit): number in a 28px column (muted), step text, points right-aligned tabular. Ticked: mint fill, teal check, number turns teal. Critical: a small signal-red rule on the left edge and the word "critical" in 12px signal.
- Sheet: white panel, 10px radius, header row (event, skill code and name, time limit), body of step rows separated by hairlines, footer with total `got / of` and the 70% mark drawn as a tick on a thin bar.
- Clock: tabular numerals with a thin ring; turns signal under 60s.
- Navigation (app): left rail on desktop (240px): event switcher at top, then Overview, Skills, Written test, Topic drills, Flashcards, Equipment, Event guide, Progress, then a separate "Clinic tour (3D)". Top bar with a menu on phones.

## Motion

One orchestrated moment on the landing: the hero rating sheet ticks itself through a skill, points counting up, ending on the score. Elsewhere motion only answers actions (tick, open, submit). Respect reduced motion (show the sheet completed, no animation).

## Copy

Plain, exact, second person. Use HOSA's own vocabulary: Round One, Round Two, rating sheet, skill, event, competitor. No hype words. Footer line on every page: "An independent study tool, not affiliated with or endorsed by HOSA-Future Health Professionals."

## 3D clinic (side mode)

Same layout and collision as before. Materials become soft clay: `meshStandardMaterial`, roughness ~0.85, no ink outlines, palette pulled toward paper, mint, teal and warm wood. Soft key light and ambient occlusion. Overlay UI uses the components above, not stickers.

---

## Revision 2 (December 2026): award-level craft

The owner judged revision 1 "still bad": too plain and empty, generic, no imagery or depth, and the 3D looked cheap. Reference: award-winning immersive sites such as Messenger (messenger.abeto.co, Awwwards). Tone stays professional (no childish mascots, no jokes), but the craft goes up a level.

What changes:
- **The world is the site.** The landing opens on a full-screen, dense, hand-crafted 3D miniature teaching hospital (a cutaway campus block floating in a single colour field). Scroll moves the camera into its wings, one chapter per part of the competition (Round One exam hall, Round Two skills lab, equipment, guide, progress). Real UI panels (rating sheet, question) appear beside the 3D at each chapter.
- **Painterly shading.** Replace flat colour with a hand-made look: a toon ramp plus subtle world-space paper/brush noise, slight per-object colour variation, soft warm light and cool shadow, thin coloured (not black) outlines. Primitives must read as crafted, not as default boxes.
- **Density.** Every surface earns detail: window grids, rooftop units, signage, trees, benches, vehicles, tiny figures, interior props visible through cutaways. Empty floors and blank walls are the enemy.
- **One bold colour field.** Signature deep clinical teal `#0F5C57` as the hero ground (like Messenger's single teal), with warm accents sun `#F2C14E` and coral `#E2674F`, mint `#BFE6DA`, linen `#F5F2EA` for paper.
- **Type with character.** Display moves to **Bricolage Grotesque** (variable: weight, width, optical size), set large, heavy and tight; it is the voice of the site. Body stays IBM Plex Sans. Newsreader retires.
- **Study app gets imagery.** Each page header carries a small live 3D vignette of its matching clinic room (rendered from the same sets), on a colour band; layouts are fuller, type larger, no sparse empty pages.

### Inspiration notes from Awwwards winners (studied December 2026)

**Messenger (abeto, SOTD/SOTY-level)**
- Every surface is hand-painted: textures carry visible brush strokes and paper grain. Shadows are painted shapes in a cooler hue, not gradients.
- Ink linework varies in weight and is slightly irregular, like a drawn line. It is dark tinted (deep blue-teal), never pure black, thicker on silhouettes and thinner on interior creases.
- The palette is one dominant field (teal sky) with a few saturated accents (red jacket, yellow button). Everything else is desaturated.
- The UI is part of the world: a hand-lettered wordmark built from blocky glyphs, a slanted dialog box with a coloured name tab, and a hand-drawn loader (a sketched envelope with LOADING lettering).
- A cinematic close camera and a character with real proportions make it feel like a film, not a toy.

**Igloo Inc (Awwwards Site of the Year 2024) and Lusion (studio, multiple SOTY)**
- A crafted preloader is the first impression: a typographic progress bar built from ASCII dashes and plus signs (Igloo), or a rolling odometer percentage counter with a thin bar (Lusion).
- They use monochrome restraint: one neutral field, white type, and the 3D carries all the colour.
- The scroll is choreographed: each scroll step is a camera move with one idea per screen.

**What Rounds takes from them (applied professionally)**
1. A preloader made from the rating sheet: a single step row whose points counter rolls like an odometer from 0 to 100 while the campus loads, ending with the tick. Not a spinner.
2. A painterly 3D world: brush or paper texture in the shader, painted cool shadows, and drawn outlines of varying weight in dark teal, so models look illustrated, not like default boxes.
3. One field colour, with accents only on meaningful things (the ambulance, the exam table, critical steps).
4. The UI belongs to the world: panels like clinical forms on a clipboard, a name-tab style for section labels (a coloured tab on a card edge, like Messenger's dialog), and a wordmark set with care (custom spacing, a tick integrated into the letterform).
5. A cinematic camera: art-directed shots per chapter with low angles and foreground props for depth, not a single overhead orbit.
6. One idea per screen while scrolling.
