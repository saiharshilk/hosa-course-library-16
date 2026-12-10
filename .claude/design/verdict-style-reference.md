# HOSA frontend design report (hand-off from the Verdict app)

Scope: frontend look, feel, structure and interaction only. The friend builds the backend and uploads resources. Everything below is taken from the Verdict source (`C:\DECA BLTDM\web\src`) unless marked **(inferred)** or **(proposal)**.

Source key used in this report:
- `globals.css`, `layout.tsx`: tokens, fonts, grain.
- `rooms/RoomShell.tsx`, `rooms/WalkShell.tsx`, `LevelPicker.tsx`, `TeamPill.tsx`, `rooms/Learn.tsx`, `rooms/RoleCards.tsx`, `rooms/Timer.tsx`, `rooms/Court.tsx`, `rooms/Prep.tsx`, `rooms/Buzzer.tsx`, `rooms/TestHall.tsx`, `rooms/Drill.tsx`, `rooms/Library.tsx`, `rooms/LiveRound.tsx`.
- `world/World.tsx`, `world/Lobby.tsx`, `Onboarding.tsx`, `hero/PlayfulHero.tsx`, `app/page.tsx`, `Bean.tsx`.
- 3D: `world/P.tsx`, `world/toon.ts`, `world/Character.tsx`, `rooms/RoomStage.tsx`, `rooms/Decor.tsx`, `rooms/RoomSets.tsx`, `rooms/JudgeStage.tsx`, `lib/rooms.ts`, `useJoystick.tsx`.
- Design memory and transcript (user feedback only).

---

## 1. What it should feel like

Verdict feels like a warm, hand-drawn, cosy 3D world you walk around in, in the spirit of Messenger's 3D rooms: cream paper, clean ink outlines, chunky rounded pills and cards, a speech bubble over a little bean-shaped character, and hard offset "sticker" shadows. You walk into a room through a coloured door, the room is a full-screen 3D diorama, and the activity slides up from the bottom when you reach a spot. Copy is short, warm, second person and sentence case. It is playful and interactive, aimed at high schoolers, and it should never look like a dashboard, a form, or a corporate SaaS page.

**Anti-goals (rejected by the user, quoted or paraphrased from the transcript):**
- Cold glass / "Evidence Room" look, icy limestone, frosted "liquid glass". The user said to "remove the cold stuff."
- A planet world. Rejected in favour of a business-room diorama and a walkable lobby.
- A "plan" or document-style UI. The user said to make it "like a business room" instead.
- A "vibe-coded", underdeveloped or flat look. The user called an early version "disgusting", "horrible" and "5-code". Detail matters: props, lighting, outlines, bubbles.
- Half-measures: the user rejected fixing the old hero, and asked for the hero and letters to be replaced outright.
- Generic stock hero imagery. Use the 3D diorama idea instead.
- Keep the existing copywriting voice. The user said they love it.

**Behaviour the user explicitly wants (and bugs they reported):**
- Walking up to a spot should start the activity. Example: "as soon as they walk to the desk, it shows the exam popup".
- Leaving a room must always work. The user reported needing a refresh to leave a room.
- Characters must not walk through furniture.
- "Start practicing" must do something on press.
- Library: a walkable room of bookshelves. Walk up to a shelf, see the books, click one to open it in a pop-up window.

---

## 2. Design tokens

### 2.1 Colour

Defined in `globals.css` under `:root` and mapped into Tailwind v4 via `@theme inline` (so `bg-cream`, `text-ink`, `border-ink`, `bg-butter` etc. work).

| Token | Hex | Where it is used |
|---|---|---|
| `--ink` | `#2b2540` | Every outline, all text (often at `/70`, `/60`, `/55`, `/45` opacity), all hard drop shadows (`var(--ink)`), 3D outline colour (`INK` in `toon.ts`), Bean eyes and legs |
| `--cream` | `#fff6e9` | "Paper": cards, pills, bubbles, popovers, room-back buttons, app page background (`.paper`), text on coral/ink buttons |
| `--butter` | `#f7d774` | Selection highlight (`::selection`), District level, Drill Hall, "Walk in" tints, secondary CTAs (`bg-butter`), Evaluation form header |
| `--mint` | `#a6dcc8` | State level, Prep Room, "Solution" score group, partner-online state, notes/tags |
| `--blush` | `#f5a9b8` | ICDC level, Courtroom door, "Present" station, Court score screen background (`#f5a9b8`), past-run bars |
| `--lilac` | `#c4bdf2` | Study Nook, Learn overlay background (`#c4bdf2`), ICDC box, "Competency" score group, `Verdict` station |
| `--coral` | `#e86f5b` | Primary CTA (`bg-coral text-cream`), "Go in", "Make a team", late timer number, character briefcase accents |
| `--glint` | `#ffe3a3` | Landing-only lamplight (`--glint`), door porthole glow in 3D |
| `--fog` `#b4adc2`, `--frost` `#fdfaff`, `--slate` `#2b2540`, `--deep` `#231d36` | | Landing "evening" tokens defined in `globals.css` (older landing sections). Not used by the app pages. |

Per-room colours (`lib/rooms.ts`, used as the room wall/door colour and the room name pill):

| Room | Hex |
|---|---|
| Drill Hall | `#f7d774` |
| Test Hall | `#9fd6e8` |
| Buzzer Room | `#ffb27a` |
| Prep Room | `#a6dcc8` |
| Courtroom | `#f5a9b8` |
| Library | `#8fb8f5` |
| Study Nook | `#c4bdf2` |
| Trophy Room | `#f7c948` |

Other literal colours in the app:
- Roles board background `#f2a97e` (peach).
- Study Nook/Learn background `#c4bdf2`.
- Courtroom score form background `#f5a9b8`.
- Hero "station" words (`PlayfulHero.tsx`): Drill `#f7d774`, Prepare `#a6dcc8`, Present `#f5a9b8`, Verdict `#c4bdf2`.
- Area colours (word/indicator cards): an `EXTRA` fallback set `CR #f9c9a8, HR #b9dff5, MK #f5b8d0, EN #cfe8a9, QM #d9cdf5, RM #f7d9a0, VM #bfe6dc`, default `#e9dcc8`.
- Score-group colours: pi `#f7d774`, solution `#a6dcc8`, competency `#c4bdf2`, overall `#f5a9b8`.

**Player / partner colours** (`lib/profile.ts`, `COLORS`): `#f28b82` (coral), `#f7c948` (yellow), `#7fcfb5` (teal), `#8fb8f5` (blue), `#b59cf2` (purple), `#f5a3c7` (pink). Partner colour = the colour three slots along the list (`(i+3) % 6`).

**Level colours** (`lib/level.ts`): District `#f7d774`, State `#a6dcc8`, ICDC `#f5a9b8`.

**Sky / world background** (`.world-sky`):
```css
background:
  radial-gradient(120% 70% at 50% 110%, #e9e1ff 0%, transparent 60%),
  linear-gradient(180deg, #ffd7c2 0%, #ffe9d6 35%, #dfe7fb 75%, #e7defc 100%);
```
Peach at top, lilac at horizon. Used behind 3D rooms and the lobby.

**Contrast note (inferred):** cream text on `#e86f5b` is roughly 3:1, which is below WCAG AA for 15-17px text. If you keep coral CTAs with cream text, consider a deeper coral (about `#c94a3a`) for text-bearing buttons. Keep `ink` for body copy.

### 2.2 Typography

- **Family:** Archivo, a variable font with a `wdth` axis, loaded via `next/font/google` in `layout.tsx`:
  ```tsx
  const archivo = Archivo({ variable: "--font-archivo", subsets: ["latin"], axes: ["wdth"] });
  const plexMono = IBM_Plex_Mono({ variable: "--font-plex-mono", subsets: ["latin"], weight: ["400", "500"] });
  ```
  `--font-display` and `--font-sans` both point at Archivo. `--font-mono` points at IBM Plex Mono, but it is defined and not used in the priority files (`font-mono` appears once, only in `globals.css`).
- **Display (headlines, room names, stickers, big numbers):** `font-display font-[820]`, widened with `[font-stretch:118%]` (sometimes `112%`), tight tracking `tracking-[-0.03em]` to `-0.045em`, `leading-[0.86]`–`0.95`, and a drawn ink outline:
  ```
  font-display font-[820] leading-[0.95] tracking-[-0.04em] text-cream [font-stretch:118%] [-webkit-text-stroke:0.05em_var(--ink)] [paint-order:stroke_fill] [text-shadow:0_0.07em_0_var(--ink)]
  ```
- **Body / UI:** Archivo at normal width. Weights are non-standard: `font-[750]` for buttons and labels, `font-[800]` for chips and small headers, `font-[820]` for card titles, `font-[650]` for body emphasis, `font-[780]` for mid-weight, `font-[850]` for the tiny mark. Use `font-semibold` (600) for secondary text and `font-bold` (700) for meta labels.
- **Size scale (as used):**
  - 11px: 3D name tags.
  - 12–12.5px: meta labels, kickers, the "(you)" tag.
  - 13px: chips, small pills, dropdown headers.
  - 13.5–14px: body in cards, secondary buttons, list items.
  - 15px: primary body and CTA label in most rooms.
  - 15.5–16px: speech bubble text, card body.
  - 17–18px: input text, hero CTA.
  - 19px: section heading in sheets (`text-[19px] font-[820]`).
  - 22px: sheet room title.
  - `clamp(1.25rem,5.2vw,1.6rem)`: study card prompt.
  - `clamp(1.7rem,7vw,2.5rem)`: role card title.
  - `clamp(2rem,9vw,2.9rem)`: word card term.
  - `clamp(2.6rem,10vw,4.6rem)`: room page title.
  - `clamp(3.5rem,16vw,5.5rem)`: timer digits.
  - `clamp(3.6rem,13vw,11rem)`: hero stickers.
- **Tracking:** `tracking-[0.2em]` on the team-code input and code display. Otherwise default.
- **Numbers:** `tabular-nums` for timers, scores and counts.
- **Leading:** `leading-snug` for body copy.

### 2.3 Lines, radii, shadows, texture

**Ink outline / borders**
- `border-[3px]` for main cards, big buttons (`BTN`), speech bubbles, the room title sign.
- `border-[2.5px]` for pills, popovers, dropdown items, room header pills.
- `border-2` for small chips, swatches and inner tiles.
- `border-2 border-dashed border-ink/30` for empty / "not yet" states and tips.
- `border-ink/20`, `/25`, `/30` for faint separators inside cards.

**Radii**
- `rounded-full`: pills and buttons (`BTN`).
- `rounded-[30px]`: onboarding card.
- `rounded-[26px]`: main cards (`CARD`), flashcards, flip cards, bottom sheets, role cards.
- `rounded-[24px]`: "Start practicing" card on the hero.
- `rounded-[22px]`: speech bubbles, the lobby hint card, the walk-in hint card.
- `rounded-[20px]`: popovers (LevelPicker, TeamPill).
- `rounded-2xl` (16px): inputs, list items, the room "tiles" in the Prep shelf, role-group chips.
- `rounded-xl` (12px): tiny inline tags and dropdown inputs.
- `rounded-[14px]`, `rounded-[9px]`: lobby room tile and book spine.

**Hard offset ("drop") shadow.** No blur. Always `0 Npx 0 var(--ink)` (or `#00000033` for a selected chip). The shadow height encodes the element's weight:

| Element | Shadow |
|---|---|
| Small chips, room pills | `shadow-[0_3px_0_var(--ink)]` |
| Buttons (`BTN`), hero CTA | `shadow-[0_4px_0_var(--ink)]` |
| Speech bubbles, hint cards, sheets (small) | `shadow-[0_5px_0_var(--ink)]` |
| Cards (`CARD`), flashcards, room pages | `shadow-[0_6px_0_var(--ink)]` |
| Onboarding card | `shadow-[0_7px_0_var(--ink)]` |
| Selected chip (dark) | `shadow-[0_3px_0_#00000033]` |
| Inner spine shadow (books) | `shadow-[inset_-6px_0_0_rgba(0,0,0,0.12)]` |

Pressed state always removes the shadow and drops the element onto it: `active:translate-y-0.5 active:shadow-none` (small) or `active:translate-y-1 active:shadow-none` (buttons).

**Paper grain.** A fixed full-screen overlay that multiplies an SVG noise over the 3D and UI:
```css
.paper-grain {
  background-image: url("data:image/svg+xml;utf8,<svg ...><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='3' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 0.17  0 0 0 0 0.15  0 0 0 0 0.25  0 0 0 .55 0'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>");
  opacity: 0.22;
  mix-blend-mode: multiply;
}
```
Used as `<div aria-hidden className="paper-grain pointer-events-none fixed inset-0" />` on every room and lobby. Tint of the noise is ink-based (`rgb(43,37,64)`).

**Focus and selection**
```css
:focus-visible { outline: 2px solid var(--ink); outline-offset: 3px; }
::selection { background: var(--butter); color: var(--ink); }
```

**Reduced motion:** `globals.css` sets all animation and transition durations to `0.01ms` under `prefers-reduced-motion: reduce`. Keep it.

**Spacing and widths**
- Page padding: `px-4 md:px-6`. Top: `pt-4 md:pt-6` for headers, `pt-6 md:pt-10` for room titles. Bottom: `pb-16`.
- Room page column: `max-w-3xl` (768px). Stage header: `max-w-5xl`.
- Walk-in activity sheet: `max-w-2xl` (672px), `max-h-[58svh] overflow-y-auto`, `p-4 md:p-5`.
- Hint card: `max-w-md` (448px), `p-3.5`.
- Speech bubble: `w-[min(88vw,440px)]`.
- Flashcard and role-card columns: `max-w-md` (448px) and `max-w-xl` (576px).
- Gaps: `gap-2`, `gap-2.5`, `gap-3`, `space-y-5` between sections.
- Cards: `p-5` (`CARD p-5`) or `p-6`/`p-8` for hero-style cards.

### 2.4 Motion tokens

| Use | Motion |
|---|---|
| Room title drop-in | `initial={{ y: 20, opacity: 0, rotate: -4 }}` to `{ y: 0, opacity: 1, rotate: -2 }`, spring `stiffness 300, damping 14, delay 0.1` |
| Bottom sheet (activity slides up) | `initial={{ y: 60, opacity: 0 }}`, spring `stiffness 380, damping 30` |
| Hint card (walk mode) | `y: 40` in, `y: 40` out, default spring |
| Speech bubble arrival (lobby) | `delay 0.9`, spring `stiffness 400, damping 22` |
| Popover (LevelPicker, TeamPill) | `y: -6, scale 0.97` to `1`, `duration 0.15` |
| Flashcard flip | `rotateY` 0 to 180, spring `stiffness 260, damping 22` (role cards: `damping 24`) |
| Card enter / exit | enter `y: 40, rotate: -4`, exit `x: 120, rotate: 10` |
| Room / overlay wipe-in | colour overlay `opacity 1 to 0`, `duration 0.4` to `0.5` |
| Door "iris" transition | `clipPath: circle(0% at 50% 45%)` to `circle(150% ...)`, `duration 0.75`, `ease [0.65, 0, 0.35, 1]` |
| Sticker letters | spring `stiffness 520, damping 14`, `delay 0.15 + i * 0.045`, rotate +-3 |
| Button hover | `hover:-translate-y-0.5` |
| Button press | `active:translate-y-0.5` or `active:translate-y-1`, shadow to `none` |
| Timer panic (last 2 min) | rotate `[0, -1.5, 1.5, 0]`, `duration 0.4`, repeat with `repeatDelay 0.6` |
| Bean float | `y: [0, -4, 0]`, `duration 2.4`, repeat, `easeInOut` |
| Bean blink | scaleY 1 to 0.1 at 94-97% of a 3.6s loop |
| Typewriter | 22 ms per character (hero "Typed") |
| Judge nod while presenting | every 22 seconds |

---

## 3. Component recipes

### 3.1 Buttons: `BTN` and the primary CTA

From `RoomShell.tsx`:
```ts
export const BTN =
  "rounded-full border-[3px] border-ink px-5 py-2.5 text-[15px] font-[750] shadow-[0_4px_0_var(--ink)] transition-transform hover:-translate-y-0.5 active:translate-y-1 active:shadow-none disabled:opacity-40 disabled:hover:translate-y-0";
```
Variants used with it:
- Primary: `${BTN} bg-coral text-cream` ("Start presenting", "Got it").
- Secondary: `${BTN} bg-white` ("Again later", "Reset").
- Warm: `${BTN} bg-butter` ("Start the clock" alt, "Shuffle them back in").
- Neutral on coloured card: `${BTN} bg-cream`.

Other button styles seen:
- Pill nav (lobby, walk mode): `rounded-full border-[2.5px] border-ink bg-cream py-1.5 pl-2 pr-3.5 text-[14px] font-[750] shadow-[0_3px_0_var(--ink)] transition-transform hover:-translate-y-0.5 active:translate-y-0.5 active:shadow-none`, with a 16px back-arrow SVG.
- Hero CTA with inner circle arrow: `rounded-full border-[2.5px] border-ink bg-coral py-2 pl-5 pr-2 text-cream shadow-[0_4px_0_var(--ink)]`, with a `h-9 w-9 rounded-full border-2 border-ink bg-cream` disc holding the arrow.
- Text links: `text-[14px] font-bold underline underline-offset-4` or `underline underline-offset-2`.

### 3.2 Cards: `CARD`

```ts
export const CARD = "rounded-[26px] border-[3px] border-ink bg-cream shadow-[0_6px_0_var(--ink)]";
```
Used with `p-5`. Sections inside cards use a `border-b-[3px] border-ink bg-butter px-5 py-3.5` header bar (see score form).

### 3.3 Header pills (room chrome)

The top bar in walk-in rooms (`WalkShell.tsx`), left to right: Lobby back, then on the right: `TeamPill`, `LevelPicker`, room name pill.

```tsx
<header className="pointer-events-none absolute inset-x-0 top-0 z-10 flex items-center justify-between gap-3 p-4 md:p-6">
  <Link href="/world" className="pointer-events-auto flex items-center gap-2 rounded-full border-[2.5px] border-ink bg-cream py-1.5 pl-2 pr-3.5 text-[14px] font-[750] shadow-[0_3px_0_var(--ink)] transition-transform hover:-translate-y-0.5 active:translate-y-0.5 active:shadow-none">
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
      <path d="M14 8H3M7 3.5 2.5 8 7 12.5" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
    Lobby
  </Link>
  <div className="flex items-center gap-2">
    <TeamPill />
    <LevelPicker />
    <span className="rounded-full border-[2.5px] border-ink px-3 py-1 text-[14px] font-[800] shadow-[0_3px_0_var(--ink)]" style={{ background: r.color }}>{r.name}</span>
  </div>
</header>
```
The room name pill takes the room colour as its background. The `pointer-events-none` wrapper with `pointer-events-auto` children lets the 3D scene stay clickable through the header.

**TeamPill (partner pill):** `rounded-full border-[2.5px] border-ink bg-cream py-1 pl-2 pr-3 text-[13px] font-[750]`. A status dot `h-2.5 w-2.5 rounded-full border-2 border-ink` is `bg-mint` when the partner is online, `bg-butter` when waiting, `bg-white` when solo. Label: "Invite partner", "Waiting for partner", or the partner's name.

**LevelPicker:** a pill with a coloured level chip (`rounded-full border-2 border-ink px-2 py-px text-[12px] font-[800]`, background = level colour), the word "level" (hidden on mobile), and a chevron that rotates 180 degrees when open. The dropdown is `w-[min(86vw,330px)] rounded-[20px] border-[3px] border-ink bg-cream p-2.5 shadow-[0_5px_0_var(--ink)]`. Each option is `rounded-2xl border-[2.5px]`, selected = `border-ink` plus the level colour as background; unselected = `border-transparent hover:border-ink/30`. Closes on outside `pointerdown` and `Escape`.

### 3.4 Speech bubble (the host's line)

Pinned over the character's head by moving a DOM node every frame (`bubble` ref).

```tsx
<div ref={bubble} className="pointer-events-none absolute left-0 top-0 z-[5] w-[min(88vw,440px)] opacity-0 will-change-transform">
  <div className="relative mb-4 rounded-[22px] border-[3px] border-ink bg-cream px-4 py-3 shadow-[0_5px_0_var(--ink)]">
    {says}
    <span className="absolute -bottom-[13px] left-1/2 h-6 w-6 -translate-x-1/2 rotate-45 border-b-[3px] border-r-[3px] border-ink bg-cream" />
  </div>
</div>
```
The tail is a rotated square with only its bottom and right borders, filled cream. Text inside is `text-[16px] font-[750] leading-snug`.

**Typewriter variant (hero, Messenger style):** a `Typed` component that reveals one character every 22 ms, with the rest kept as `invisible` to hold the layout.

### 3.5 Bottom sheet (activity) and hint card

- Hint (not at a spot): `pointer-events-auto mx-auto max-w-md rounded-[22px] border-[2.5px] border-ink bg-cream p-3.5 shadow-[0_5px_0_var(--ink)]`. Contains a one-line instruction and "Walk to ..." buttons.
- Walk-to button: `flex items-center gap-2 rounded-full border-[2.5px] border-ink bg-white py-1 pl-1 pr-3 text-[13px] font-[750] shadow-[0_3px_0_var(--ink)]`, with a `h-5 w-5 rounded-full border-2 border-ink` swatch in the spot's colour.
- Activity sheet (at a spot): `pointer-events-auto mx-auto max-h-[58svh] max-w-2xl overflow-y-auto rounded-[26px] border-[3px] border-ink bg-cream p-4 shadow-[0_6px_0_var(--ink)] md:p-5`. It slides up with `initial={{ y: 60, opacity: 0 }}`, spring `380/30`.
- Sheet header row: section title `text-[19px] font-[820]` left, "Step back" text button right: `text-[13px] font-[750] underline underline-offset-2`.

### 3.6 Flip study card (flashcards)

From `Learn.tsx`. A 3D-looking card (CSS `preserve-3d`) that flips on click; the front is cream, the back takes the area colour.

```tsx
<div className="relative h-[min(58vh,380px)] [perspective:1200px]">
  {queue.length > 1 && <div className="absolute inset-0 translate-y-3 rotate-2 rounded-[26px] border-[3px] border-ink bg-cream/70" />}
  <AnimatePresence mode="popLayout">
    <motion.button
      key={`${deckId}-${card.id}`}
      onClick={() => setFlipped(!flipped)}
      initial={{ y: 40, opacity: 0, rotate: -4 }}
      animate={{ y: 0, opacity: 1, rotate: 0, rotateY: flipped ? 180 : 0 }}
      exit={{ x: 120, opacity: 0, rotate: 10 }}
      transition={{ type: "spring", stiffness: 260, damping: 22 }}
      className="absolute inset-0 rounded-[26px] [transform-style:preserve-3d]"
    >
      <span className="absolute inset-0 flex flex-col items-center justify-center rounded-[26px] border-[3px] border-ink bg-cream p-6 text-center shadow-[0_6px_0_var(--ink)] [backface-visibility:hidden]"> {/* front */} </span>
      <span className="absolute inset-0 flex flex-col justify-center rounded-[26px] border-[3px] border-ink p-6 text-left shadow-[0_6px_0_var(--ink)] [backface-visibility:hidden] [transform:rotateY(180deg)]" style={{ background: color }}> {/* back */} </span>
    </motion.button>
  </AnimatePresence>
</div>
```
Behaviour:
- Under the card: "Again later" (`${BTN} flex-1 bg-white`) and "Got it" (`${BTN} flex-1 bg-coral text-cream`). "Got it" removes the card from the deck; "Again later" sends it to the back of the queue. Both wait 150 ms before advancing.
- A "stack" hint card sits behind the current card (`translate-y-3 rotate-2`).
- Front copy prompts the learner: "What would you tell the judge? Say it, then tap to flip." Back shows the answer as a bullet list (`h-2 w-2 rounded-full border-2 border-ink bg-cream` bullets).
- End state: a cream card with "All N known." (`font-display text-[40px] font-[820]`) and "Shuffle them back in".

### 3.7 Role card (flip, with arrow keys)

From `RoleCards.tsx`. Full-screen overlay with a peach background (`bg-[#f2a97e]`) and a stacked card. The front is cream with the role title, the back is the role's colour with three list sections and a "How to open" box.
- Overlay: `fixed inset-0 z-50 overflow-y-auto bg-[#f2a97e] px-4 pb-10 pt-4 text-ink`.
- Filter chips: unselected `rounded-full border-[2.5px] border-ink bg-cream px-3 py-1 text-[13px] font-[780] hover:-translate-y-0.5`; selected `-translate-y-0.5 bg-ink text-cream shadow-[0_3px_0_#00000033]`.
- List items inside the back: `rounded-xl border-2 border-ink/25 bg-cream/80 px-2.5 py-1.5 text-[13.5px] leading-snug`.
- Keyboard: left and right arrows move, space or enter flips, Escape closes. Footer hint: "← → to move, space to flip, Esc to close".

### 3.8 Level, filter and deck chips

Deck picker tiles (Learn): `flex items-center gap-2 rounded-2xl border-[2.5px] border-ink bg-white py-1.5 pl-1.5 pr-3 text-[14px] font-[750] shadow-[0_3px_0_var(--ink)] hover:-translate-y-0.5 active:translate-y-0.5`, with a `h-6 w-6 rounded-lg border-2 border-ink` colour swatch and a count in `opacity-55 tabular-nums`.

Area/tag chips (Drill, Test): same family, sized down. Selected = `bg-ink text-cream`.

### 3.9 Timer

From `Timer.tsx`. Uses real time, not interval drift (`endAt` timestamp). Layout:

```tsx
<div className={`${CARD} p-5`}>
  <div className="flex items-center justify-between">
    <span className="text-[14px] font-[750] text-ink/60">{label}</span>
    <span className="text-[13px] font-semibold text-ink/50">{minutes} min</span>
  </div>
  <motion.div className={`mt-2 font-display text-[clamp(3.5rem,16vw,5.5rem)] font-[820] leading-none tracking-[-0.03em] tabular-nums ${late ? "text-coral" : "text-ink"}`}>
    {mm}:{ss}
  </motion.div>
  <div className="mt-4 h-3.5 overflow-hidden rounded-full border-[2.5px] border-ink bg-white">
    <div className="h-full rounded-full bg-ink transition-[width] duration-300" style={{ width: `${frac * 100}%` }} />
  </div>
  <div className="mt-5 flex gap-2.5">
    <button className={`${BTN} flex-1 ${running ? "bg-butter" : "bg-coral text-cream"}`}>{running ? "Pause" : "Start the clock"}</button>
    <button className={`${BTN} bg-white`}>Reset</button>
  </div>
</div>
```
- The clock turns coral and wobbles in the last 120 seconds.
- It rings once on zero (`onDone`). With a team, the clock is shared (`sync`) and either partner can start, pause or reset it.

### 3.10 Score form with band levels

From `Court.tsx`. Presented as a full-screen blush overlay (`bg-[#f5a9b8]`) with a card inside.
- Header: `flex items-center justify-between border-b-[3px] border-ink bg-butter px-5 py-3.5`, title `text-[15px] font-[800]`, and a running total chip `rounded-full border-[2.5px] border-ink bg-cream px-3 py-0.5 text-[16px] font-[820] tabular-nums` that "pops" (`initial scale 1.25`) when it changes.
- Group header row: `border-y-2 border-ink/10 bg-ink/[0.03] px-5 py-2 text-[12px] font-bold text-ink/60`.
- Score buttons: one row of `r.max + 1` radio buttons, each `h-7 flex-1 rounded-md border-2 border-ink transition-transform active:scale-90`. Filled up to the chosen value in the group colour, otherwise white. Use `role="radio"` and `aria-checked`.
- Band line under each row: band name left (`text-[12px] font-semibold text-ink/55`), "How to reach the top band" link right when not at the top.
- Tip box: `mt-2 block rounded-xl border-2 border-dashed border-ink/25 px-3 py-2 text-[13.5px] leading-snug`, animated open with height `0 to auto`.
- Footer: "N lines left to score" left, `${BTN} bg-coral text-cream` "Save this run" right (disabled until all lines are scored).
- Past runs as a bar chart: `flex h-16 items-end gap-1.5`, each bar `flex-1 rounded-t-md border-2 border-ink bg-blush`.

**HOSA note:** the band names are DECA-specific (`Novice, Developing, Proficient, Exemplary`, from `lib/data/event.ts`). Keep the pattern (radio chips plus a band label), but take band names and point values from the friend's official rubric.

### 3.11 Toggles, checkboxes, inputs

- Checkbox (native, accent-coloured): `<input type="checkbox" className="h-4 w-4 accent-[#2b2440]" />` next to `text-[13.5px] font-[700]` label text.
- Text input (onboarding, large): `mt-6 w-full rounded-2xl border-[3px] border-ink bg-white px-4 py-3.5 text-[18px] font-semibold text-ink outline-none placeholder:text-ink/30 focus:bg-butter/30`.
- Text input (team code, compact): `w-full rounded-xl border-2 border-ink bg-white px-2.5 py-1.5 font-[800] uppercase tracking-[0.2em] outline-none focus:bg-mint/20`.
- Colour swatches (onboarding): `h-12 w-12 rounded-full border-[3px] border-ink`. Selected: `-translate-y-1 scale-110 shadow-[0_4px_0_var(--ink)]`. Others: `hover:-translate-y-0.5`.
- Option pills (onboarding "Next competition"): `flex-1 rounded-2xl border-[3px] border-ink py-2.5 text-[15px] font-[750]`. Selected: `bg-lilac shadow-[0_4px_0_var(--ink)] -translate-y-0.5`. Unselected: `bg-white`.
- Progress dots (onboarding): `h-2.5 rounded-full border-2 border-ink`, `w-8 bg-butter` when reached, `w-2.5 bg-white` when not.
- Ordinal radio chips (scores): see 3.10.

### 3.12 Onboarding (the "walk in" form)

From `Onboarding.tsx`. Three steps (name, partner, look), each with a one-line question in display type and a grey sub-line.
- Two `Bean` characters stand side by side, the partner one slides in from the right at step 1+. The main bean is 96px, growing to 118px on the last step.
- Card: `rounded-[30px] border-[3px] border-ink bg-cream p-6 shadow-[0_7px_0_var(--ink)] md:p-8`.
- Primary button: `rounded-full border-[3px] border-ink bg-coral px-6 py-3 text-[16px] font-[750] text-cream shadow-[0_5px_0_var(--ink)] enabled:hover:-translate-y-0.5 enabled:active:translate-y-1 enabled:active:shadow-none`. Label: "Next", then "Walk in".
- Back: `rounded-full px-3 py-2 text-[15px] font-semibold text-ink/60 hover:text-ink` (no outline).
- Exit: a full-screen butter circle wipe (`clipPath circle(0% to 150%)`, `duration 0.7`) with "Opening the doors...".

### 3.13 Display stickers (hero and titles)

From `PlayfulHero.tsx`, the playful headline. Each letter is its own `motion.span`, spinning and bouncing in one by one.

```ts
const STICKER =
  "font-display font-[820] leading-[0.86] tracking-[-0.035em] [font-stretch:118%] [-webkit-text-stroke:0.045em_var(--ink)] [paint-order:stroke_fill] [text-shadow:0_0.06em_0_var(--ink)]";
```
Size: `text-[clamp(3.6rem,13vw,11rem)]`. Colour comes from the station (butter, mint, blush, lilac). Letters alternate `rotate: +3 / -3`. Inactive letters drop `y: 60, scale 0.4, opacity 0`.

### 3.14 Title card and "door opens" transitions

- Title card: a cream full-screen layer with a sticker wordmark (`text-butter`), one line of copy, and a coral "Step inside" CTA that appears after a 900 ms loading bounce (three butter dots with `border-2 border-ink`).
- Room entry: a full-screen overlay in the room colour that expands from the centre (`clipPath circle`) with the room name in sticker type and `does` line under it. Lasts about 950 ms before the route changes.
- Room page enter/leave: a colour overlay that fades out over 0.4–0.5 s, so the room "opens out of its door".

### 3.15 Bookshelf spines (Library)

From `Library.tsx`. Each book is a button styled as a spine:

```tsx
<motion.button
  whileHover={{ y: -14, rotate: -1.5 }}
  whileTap={{ y: -6 }}
  transition={{ type: "spring", stiffness: 420, damping: 22 }}
  className="relative flex shrink-0 flex-col items-center justify-between rounded-t-[9px] rounded-b-[3px] border-[3px] border-ink pb-2 pt-2.5 shadow-[inset_-6px_0_0_rgba(0,0,0,0.12)]"
  style={{ background: color, height: h, width: w }}
>
```
Vertical title text uses `writingMode: "vertical-rl"` rotated 180 degrees. Band lines: `h-2 w-full border-y-[2.5px] border-ink/70`. A small cream tag `rounded-full border-2 border-ink bg-cream` holds the level mark.

### 3.16 Roles, quiz and round widgets

- Question card in live rounds: `rounded-2xl border-[2.5px] border-ink bg-blush p-3` with the question in `text-[15.5px] font-[800]`.
- Answer tiles: `rounded-xl border-2 border-ink px-2 py-1 text-[12px] font-[700]`, `bg-mint` when chosen, `bg-white` otherwise.
- Live transcript: `rounded-2xl border-[2.5px] border-ink bg-white p-2.5 text-[13.5px]`.
- Speaker chip: `rounded-full border-[2.5px] border-ink px-3 py-1 text-[13.5px] font-[800]`, lifted (`-translate-y-0.5 shadow-[0_3px_0_var(--ink)]`) when active, with a small pulsing coral dot.
- Result or feedback callouts: `rounded-2xl border-[2.5px] border-ink bg-mint p-3.5` (positive) and `bg-lilac` (ICDC/extra), `border-2 border-dashed border-ink/40 bg-white/60` for tips.

---

## 4. Layout and navigation model

### 4.1 Route map (as built)

| Route | Screen |
|---|---|
| `/` | Landing (`PlayfulHero` plus sections, `app/page.tsx`) |
| `/start` | Onboarding (name, partner, look, level) |
| `/world` | Walkable lobby (`World.tsx` + `Lobby.tsx`) |
| `/drill`, `/test`, `/buzz`, `/case`, `/court`, `/library`, `/learn`, `/trophy` | Rooms (see 4.3) |
| `/join/[code]` | Partner invite |
| `/api/grade` | Grader (backend; not frontend) |

### 4.2 The lobby (`/world`)

- Full-screen R3F `Canvas` with a cut-away hall. Doors sit along the back wall, one per room, in the room colour. The character (you) and the partner character walk the hall.
- **Labels ride on the 3D:** each door has an absolutely positioned HTML label (`rounded-full border-[2.5px] border-ink bg-cream px-3 py-1 text-[13px] font-[750] shadow-[0_3px_0_var(--ink)]`) positioned each frame from the projected 3D point. Near a door the label is coloured and scaled up (`scale-110`).
- **Greeting bubble:** a cream bubble at `top-20 md:top-24` reading "Welcome in, [name]." with the controls hint. It disappears once you move.
- **Bottom dock:** when you are next to a door, a card slides up: colour tile (`h-11 w-11 rounded-[14px] border-[2.5px]`), room name, one-line `does` text, and a coral "Go in" pill. Otherwise a horizontal scrolling row of room pills (`-mx-3 flex gap-2 overflow-x-auto`, scrollbar hidden) appears; the walking-to one turns `bg-ink text-cream` with "Walking to the ...".
- **Top-left wordmark:** `-rotate-2 rounded-2xl border-[2.5px] border-ink bg-cream px-3.5 py-1.5 shadow-[0_3px_0_var(--ink)]` with the app name in `font-display text-[19px] font-[800] [font-stretch:118%]`.
- **Top-right:** a profile pill (overlapping colour dots for you and partner), then `TeamPill` and `LevelPicker` stacked, right-aligned.
- Entering a door: the room colour irises out, the room name appears large, then the route changes.
- "Back from the [Room]" toast on return, for 2.6 s.

### 4.3 Walk-in room pattern (`WalkShell`)

Used by Learn, Prep, Court, Buzzer, Test, Drill, Library and Trophy rooms.

1. **Full-screen 3D stage** (`RoomStage`, R3F). Camera follows you, then frames the spot you walk to.
2. **Host speech bubble** pinned to the host's head (the `says` prop). Copy changes with the current spot (`LINES[spot]`).
3. **Header:** Lobby pill, `TeamPill`, `LevelPicker`, room name pill.
4. **Bottom area:**
   - When not at a spot: a hint card with "Walk to X" buttons for each spot in the room.
   - When at a spot: the activity sheet (`children(at, leave)`) slides up. Its "Step back" link calls `leave()`, which walks you off the spot and clears the activity.
5. **Arriving** at a spot (within `r` of `stand`) calls `arrive(spot.id)`. That is what starts the activity (timer, exam popup, drill question, card deck, etc.). This is the "walk to the desk and it starts" behaviour the user asked for.
6. **Partner summon:** when the partner starts an activity, you are moved into place automatically (`summon` prop).

Walk-in spot definitions (from `RoomStage.tsx`) look like this:
```ts
{ id: "table", label: "the prep table", stand: [x, z], partner: [x2, z2], face: Math.PI, r: 0.7, color: "#7fcfb5",
  cam: { pos: [0, 4.6, 7.4], look: [0, -0.4, -1.6] } }
```
Each spot has its own camera position and look target, so the view changes when you arrive.

### 4.4 Non-walk pages (`RoomShell`)

Used for the Trophy Room and other pages that are not walk-in. It is a full-page room with:
- Room colour as page background (`style={{ background: room.color }}`) with the paper-grain overlay.
- Lobby back pill at the top-left, optional `aside` at the top-right.
- Room title (sticker-style drop-in, rotated -2 degrees), a grey one-line `does` description, then content in `max-w-3xl`.
- `StageShell`: a 3D stage across the top (`h-[50svh] min-h-[320px] md:h-[58vh]`, `border-b-[3px] border-ink`, `world-sky`), with the bubble inside, then cards underneath.

### 4.5 Input

- **Desktop:** WASD or arrow keys walk you (`keydown`/`keyup` on `window`, ignored while typing in an input). In the lobby, Enter or E walks you to the nearest door. Clicking the floor sets a walk target. Clicking a door label or walk button sets a target.
- **Touch:** a floating thumb-stick. Put a thumb anywhere on the room and drag. The stick is a 88px ring (`border-[2.5px] border-ink/60 bg-cream/50`) with a 40px knob (`border-[2.5px] border-ink bg-cream`). Max drag radius is 46px in the lobby and 44px in rooms (`useJoystick.tsx`). Mouse input is ignored by the stick, so click-to-walk still works on desktop.
- Hint copy switches by device: desktop "WASD or arrow keys to walk, or click the floor." vs mobile "Drag anywhere to walk, or tap the floor." (use `hidden md:inline` / `md:hidden`).
- When an activity sheet is open the stick and walk input are disabled (`handlers` removed), so the page scrolls instead of walking.

### 4.6 Things that must work (from the user's bug reports)

- **Leave always works.** Stepping back or leaving a room must reset state (`leave()` / `onLeave`). The user had to refresh to leave a room.
- **Arrival starts the activity.** Walking to a spot shows the activity; you do not need a second button.
- **Start buttons do something.** "Start practicing" on the landing must navigate or start the flow.
- **No walking through furniture.** Keep characters out of desks and shelves (see 5.7).
- **Routing back works.** Returning from a room shows the lobby with the room you came from as the spawn point (`sessionStorage`).

---

## 5. 3D art direction

### 5.1 Principles

- **Cel-shaded, hand-drawn, toy-like.** Three flat light bands. No realistic shading.
- **Clean, thin ink outlines** on almost everything (inverted-hull outline, see 5.2). The user called the earlier thick-outline version "bulky"; keep lines thin and capped so far-away props do not get heavier.
- **Warm cream walls, wood floors, bright pastel accents.** Every room has the same kit, so they read as one building.
- **Chunky, readable props.** Each prop is built from a few primitives (boxes, cylinders, spheres, capsules, torus), and most have a `line` outline.
- **Soft blob shadows** under characters, and real shadows from one directional light.
- **Slim, non-intersecting models.** Collide with simple boxes and circles; keep props away from walking lanes.

### 5.2 Toon material and ink outline (`toon.ts`)

```ts
// three hard light bands
const data = new Uint8Array([90, 90, 90, 255, 175, 175, 175, 255, 255, 255, 255, 255]);
gradient = new THREE.DataTexture(data, 3, 1, THREE.RGBAFormat);
gradient.minFilter = THREE.NearestFilter; gradient.magFilter = THREE.NearestFilter;

export function toon(color: string, emissive?: string) {
  // cached MeshToonMaterial with gradientMap: toonGradient()
  // emissive: intensity 0.6
}
export const INK = "#2b2540";
```

Outline is an inverted hull: a back-face copy pushed out along its normals, drawn in ink. Width stays roughly constant on screen:
```glsl
vec4 mv = modelViewMatrix * vec4(position, 1.0);
vec3 n = normalize(normalMatrix * normal);
mv.xyz += n * uWidth * clamp(-mv.z / 12.0, 0.55, 1.5); // capped: an uncapped 3x made distant props look bulky
gl_Position = projectionMatrix * mv;
```
Fragment: `gl_FragColor = vec4(uColor, 1.0);` with `uColor = INK`, `side: THREE.BackSide`. The hull geometry is welded (`mergeVertices(..., 1e-4)`) so box corners stay closed.

### 5.3 The `P` primitive (`world/P.tsx`)

Every visible solid in the app goes through `P`. It gives you a cel mesh with shadows and an outline in one component.

```tsx
export function P({ children, color, emissive, line = 0.035, ...props }) {
  const ref = useRef<THREE.Mesh>(null);
  useLayoutEffect(() => {
    const m = ref.current;
    if (!m || line <= 0) return;
    const hull = new THREE.Mesh(hullGeometry(m.geometry), outlineMaterial(line * 0.6));
    hull.raycast = () => {};
    m.add(hull);
    return () => { m.remove(hull); };
  }, [line]);
  return (
    <mesh ref={ref} castShadow receiveShadow material={toon(color, emissive)} {...props}>
      {children}
    </mesh>
  );
}
```
Usage: `<P color="#fff6e9" position={[0, 1.3, 0]} line={0.04}><boxGeometry args={[1.7, 2.7, 0.16]} /></P>`. Typical outline widths: `0.02`–`0.05` for props, `0.015` for small details, `0` for hair-thin parts (e.g. legs, shoes).

### 5.4 Lighting, cameras and canvas

All room and lobby canvases share the same lights:
```tsx
<Canvas shadows dpr={[1, 1.75]} gl={{ antialias: true, alpha: true }} camera={{ fov: 38, near: 0.1, far: 80, position: [0, 4.4, 11.6] }}>
  <hemisphereLight args={["#fff4e4", "#b6a6d9", 1.35]} />   {/* warm sky, lilac ground */}
  <directionalLight position={[5, 10, 7]} intensity={2.0} color="#fff1dc" castShadow
    shadow-mapSize={[1024, 1024]} shadow-camera-left={-8} shadow-camera-right={8}
    shadow-camera-top={8} shadow-camera-bottom={-8} shadow-bias={-0.0005} shadow-normalBias={0.03} />
  ...
</Canvas>
```
- Rooms: `fov 38`, start `[0, 4.4, 11.6]`. Lobby: `fov 40`, start `[0, 8, 12]`, shadow map 2048, shadow frustum ±14.
- Canvas background is transparent (`alpha: true`); the CSS `world-sky` gradient shows through.
- Camera: follows the player with lerp (`1 - exp(-3*dt)`), then frames the active spot (`cam.pos` and `cam.look`). The judge's "HIGH" angle is `pos [0, 5.2, 10.2]`, `look [0, 0.55, -1.4]`.

### 5.5 Characters

**3D character (`Character.tsx`)**: a "bean". Original design, built from primitives:
- Body: a slim capsule (`capsuleGeometry args={[0.25, 0.42, 8, 20]}`) in the player's colour, `line={0.026}`. Arms sit at x = ±0.275 so they touch the body; feet sit on the floor (centre y 0.07), never below it.
- Two legs: thin ink capsules with cream "shoe" spheres.
- Two arms: small coloured capsules. The right arm holds a briefcase (`#9a6a4f` box with a `#f7d774` handle).
- Eyes: two ink ellipsoids (`scale [1, 1.35, 0.6]`) that blink (scaleY to 0.1 every 3.6 s).
- Cheeks: a `#f28b82` flattened sphere.
- Collar: a thin cream torus wrapped horizontally round the body at y 0.28 (`line 0.015`). The comment says "it's a business event". For HOSA this is where a stethoscope or a lanyard goes.
- Blob shadow: a flat circle `opacity 0.16`.
- Walk pose: `pose(phase, amount, time)` swings legs and arms and bobs the body.

**2D bean (`Bean.tsx`)**: the same character as an SVG (`viewBox 0 0 100 125`), with the body rect (`x 22 y 14 w 56 h 88 rx 28`) filled with the player colour, a cream smile stripe, ink eyes that blink, and a waving arm. Used on onboarding and the landing hero. Keep both in sync.

**Judge NPC**: same bean kit with `JudgeBits` (glasses, bow tie) on a raised bench. Scale 1.3–1.45 (taller than the player).

### 5.6 Rooms, sets and props

Each room is a set of `P` primitives, with the room colour in the wall and door.

Shared shell: floor box about 16 x 13, back wall 16 wide, side walls at x = ±8.1, all with `line 0.05`.

| Room / set | Floor and walls | Props (examples from the source) |
|---|---|---|
| Lobby hall (`Lobby.tsx`) | wood `#e9c49a`, wall `#fbeedd`, floor stripes `#dcb184`, runner rug | 8 doors (frame `#fff6e9`, door in room colour, round porthole `#ffe3a3` with emissive `#ffcf6e`, knob `#f7c948`, sign board with room icon), benches, plants (`#a6dcc8` with `#4f8f86` leaves), wall strip lights |
| Courtroom (`JudgeStage.tsx`, court) | floor `#d9a77c`, wall `#f3e2cc`, panelling `#b98560` and columns `#a8734f`, seal `#f7d774` | judge's bench, scales of justice, counsel table, flags |
| Buzzer (quiz show) | `#e9c49a` floor, `WALL` cream | buzzer podiums (`#e86f5b` buttons), show lights |
| Drill Hall | `DrillSet` (in `Decor.tsx`) | the drill stand (`#f7c948`), a coach figure |
| Test Hall | `TestSet` (`Decor.tsx`) | desks along 4 x 2 grid (`DESKS`), a centre desk, exam sheet props |
| Study Nook (`RoomSets.tsx`) | floor `#d6b38f`, wall `#ece6fb`, sides `#f2edfc` | corkboard indicator board (wood `#c99a74`, cards in `#f7d774 #f5a9b8 #a6dcc8 #9fd6e8 #c4bdf2 #ffb27a`), word wall, roles easel, plants (`#e86f5b` pots, `#7fcfb5` leaves) |
| Prep Room | `PrepSet` (`RoomSets.tsx`) | prep table, case shelf, door to Courtroom |
| Library (`LibrarySet.tsx`) | bookcases by level (ICDC `#f5a9b8`, State `#a6dcc8`, District `#f7d774`), sign | bookcase shelves, librarian desk, book spines |
| Trophy Room (`TrophySet.tsx`) | trophy case, score wall (`ScoreWall`, `Bars`), coach desk | trophies (`#f7c948` body), bars chart |

Generic decor kit (`Decor.tsx`, used across rooms): `Clock`, `Window`, `Poster`, `Pendant`, `Baseboard`, `Boards`, `Fern`, `Mug`, `BookStack`, `Cat`, `StringLights`, `Pennants`, `Bench`, `Globe`, `Backpack`, `Trophy`, `Rail`, `StudioCam`, `Spotlight`, `Laptop`, `Chair`, `WaterCooler`, `CoatRack`, `Bin`, `Cushion`. Each returns a few `P` primitives. Decor positions also add boxes to collision (`DECOR_BOXES`).

**Spot glow rings** (`Rings` in `RoomStage.tsx`): flat coloured discs at `y 0.03` on the floor at each spot, in the spot's colour, so the player sees where to walk.

### 5.7 Collision, walking and slim models

- Walkable area per room: a `bounds` box (e.g. `[-7.3, -1.5, 7.3, 5.8]`) plus solid boxes. The player has a body radius of `BODY = 0.3` (a little larger than the 0.25 body, so nothing visibly touches). Each frame the position is clamped into bounds and pushed out of boxes with a circle-vs-box test.
- Lobby: floor `x -12.4..12.4`, `z -4.3..4.6`, plus round obstacles (`r 0.7–1.0`) at the room ends and between doors. The same keep-out rule applies to the partner.
- Desks, benches and shelves are listed as boxes in `WORLD[variant].boxes`. Keep props' collision boxes in sync when you move them.
- **No clipping, ever.** The user reported models "glitching through other things". Rules that came out of the fix:
  - Nothing mounted on a wall may overlap a door frame (the lobby bulletin board and clock used to sit inside the Prep and Courtroom frames; they now sit in the gap between doors).
  - A plant or prop must fit inside its gap with clearance: a pot plus foliage needs about 1.6 wide; never put one where it overlaps a side wall.
  - Shelves are built open (back panel, sides, top, bottom, middle board), and items are sized so the row fits inside, rather than being boxes buried inside a solid block.
  - Flat details in windows (hills, clouds) are squashed to about 0.03 deep so they do not poke out into the room or through the wall.
  - Easel or stand legs go behind the board, not through it.
  - NPCs stand clear of their desks: body front edge behind the desk's back edge.
  - Check it with a script: walk every mesh's world bounding box, group meshes by prop, and list pairs from different props that interpenetrate by more than about 6 cm.
- Keep geometry low poly: spheres 12–24 segments, capsules 8 radial, cylinders 16–40. The app is built for phones.

### 5.8 Lobby specifics

- Hall: `26 x 10` base, 25 floor stripes, doors on the back wall at `z = -4.98`, room x positions `-11.55, -8.25, -4.95, -1.65, 1.65, 4.95, 8.25, 11.55` (8 doors, 3.3 apart).
- Door label anchor: `y 3.95`, `z -4.9`, projected to screen each frame.
- Character spawn: `(-0.6, 2.6)`, yaw `0.25`. Walk-to-door auto-walk stops in front of each door (`DOOR_Z -4.45`), then shrinks into the door.

---

## 6. Copy and voice

Voice: plain, warm, second person, sentence case, short. The host (judge, coach, evaluator) speaks in first person and addresses the learner as "you" (and "both of you" for teams). Short sentences, no jargon, no exclamation storms, a bit of playful phrasing.

Examples from the app (keep the pattern, not the words, for HOSA):
- Landing CTA: "Start practicing." Under it: "Free while in beta. No card."
- Hero hint: "Walk with WASD or the arrow keys" / "Drag anywhere to walk".
- Lobby greeting: "Welcome in, [name]." then "Walk through a door to go in."
- Lobby back toast: "Back from the [Room]".
- Onboarding: "Who's on the case?" / "Your first name is plenty." / "Nice to meet you, [name]. Who's your partner?" / "BLTDM is a team event. You can add them later." / "Pick your look." / "And tell us where you're competing next." Button: "Next", "Walk in", "Solo for now". Loading: "Opening the doors..."
- Judge (court): "Good to meet you both. I'm the [judge] at [company]. I'm looking forward to hearing your ideas." / "I'm listening. Take me through your plan." / "Thank you both for your work today. Here is my form, filled in from what you said."
- Coach (drill): "Nice. That's it." / "Yes! Next one." / "Clean. Keep going." / "That's the one."
- Prep table: "Thirty minutes. I've set out an outline for you: one box per indicator. Fill each one in."
- Study card: "What would you tell the judge? Say it, then tap to flip." / "Which word is this? Tap to flip."
- Role cards: "What does this judge care about? Say it, then tap to flip." / "← → to move, space to flip, Esc to close".
- Level picker: "Which level are you training for?"
- Team pill: "Practice together" / "Share one case, your notes, the split and the clock..." / "Got a code from your partner?" / "Your partner shows up here when they open the link."
- Timer: "Start the clock" / "Keep going" / "Pause" / "Reset".
- Empty / done states: "All N known." / "Shuffle them back in" / "Saved. Run it again tomorrow."
- Disclaimer footer: "Verdict is an independent study tool, not affiliated with or endorsed by DECA Inc." (replace for HOSA with the appropriate independence line).

Rules to keep:
- Name the thing you do in the room ("Walk to the indicator board", "Sit at the table to prep").
- One clear next action per card.
- Explain the mechanic in the sub-line, not in a modal.
- Replace official-body names with the friend's confirmed names. Do not invent rubric language.

---

## 7. HOSA translation

### 7.1 Feature and room map

Every Verdict room has a plausible HOSA counterpart below. Event names and rubric details are **proposals**. The friend should supply the official HOSA event list and rules. Do not hard-code official names, points or timings.

| Verdict feature | What it does | HOSA equivalent (proposal) |
|---|---|---|
| Lobby (hall with doors) | Hub; one door per room | **Clinic corridor** or **conference hall**, one door per area. Keep the same door, sign and porthole kit. |
| Drill Hall | 10-question drill, one topic or mixed, instant reason | **Rounds Ward**: 10-question drill per topic (medical terminology, anatomy, body systems, health careers, safety). |
| Test Hall | Timed written exam, quick or full, flags, grid | **Written Exam Room**: timed knowledge test, grid of questions, flag for review. Use the friend's item bank and time rules. |
| Buzzer Room | Judge reads a definition, buzz, pick the term from four | **Terminology Buzzer**: read a term or definition (medical terms, prefixes and suffixes, abbreviations). Keep the buzz and the four-option pick. |
| Prep Room | 30-minute case, shelf of cases, notes, outline | **Scenario Prep Room**: read a patient scenario and prep notes on a clock. Duration per HOSA rules (friend supplies). |
| Courtroom | Present to judge, two questions, scored on a form | **Skills Station**: perform the skill with an evaluator holding a clipboard, then score on a checklist. Use the official checklist. |
| Tournament / Finals (State, ICDC sims) | Level-gated simulations | Optional later: **Finals simulator** with a tougher evaluator. Only if HOSA runs a final round at that level. |
| Library | Walk-in shelves of cases, click to open, read, practise | **Resource library**: shelves per year or event, open any past scenario or sample. Friend uploads the resources. |
| Study Nook | Flashcards: indicators, vocab, roles board | **Flashcard Nook**: flashcards for medical terms, anatomy, abbreviations, and a **health careers board** for the roles the evaluator may play. |
| Trophy Room | Wins, score wall, what to practise next | **Trophy Room** (kept as named). Score wall and "practise next" stay. |
| TeamPill (partner) | Invite partner, shared timer, shared case | **Partner pill**: same. HOSA team events use two or more members (friend to confirm). |
| LevelPicker (District / State / ICDC) | Training level | **Level picker** with the levels the friend confirms (for example chapter, state, international; **verify**). Keep the pill and dropdown pattern. |
| Onboarding | Name, partner, look, competition | Same flow; change the copy from "case" to "team" and the competition question to the HOSA level. |
| Landing (hero + sections) | Sticker hero, feature sections, CTA | Same structure with HOSA copy and imagery. Replace the "BMA exam" line with the friend's event list. |

### 7.2 Palette shift (keep the structure)

Keep the same token names and the same cream and ink. Shift the accent hues toward clinical teal, mint and soft red-cross pink. Proposals (inferred, check contrast):

| Token | Verdict | HOSA proposal | Notes |
|---|---|---|---|
| `--ink` | `#2b2540` | keep `#2b2540` or `#1f2a3d` | Cooler navy ink reads more clinical. Keep outlines and shadows in ink. |
| `--cream` | `#fff6e9` | keep `#fff6e9` | The paper. |
| `--butter` | `#f7d774` | `#f7d774` (keep) or `#fbe38a` | Use for "District" / warm highlights. |
| `--mint` | `#a6dcc8` | `#a6e3d3` | Clinical mint. Primary "good" state. |
| `--blush` | `#f5a9b8` | `#f6a6a6` | Soft red-cross pink. Error and "needs review" tints. |
| `--lilac` | `#c4bdf2` | `#a9d8e6` (clinical blue-teal) | Replace lilac with a light clinical blue. |
| `--coral` | `#e86f5b` | `#d9463f` (red-cross red) or `#c94a3a` for text-bearing buttons | Primary CTA. Check contrast with cream text. |
| Sky (`.world-sky`) | peach to lilac | `#d6f3ea` to `#fff6e9` to `#dbeefa` to `#e7f6f1` **(proposal)** | Mint-to-blue horizon. |

Room colours (`lib/rooms.ts` equivalents) for the eight HOSA rooms, keeping them pastel and distinct, for example: Rounds Ward `#f7d774`, Written Exam `#9fd6e8`, Terminology Buzzer `#ffb27a`, Scenario Prep `#a6e3d3`, Skills Station `#f6a6a6`, Resource library `#8fb8f5`, Flashcard Nook `#c9bff0`, Trophy Room `#f7c948`. All **(proposal)**.

### 7.3 Medical props (3D)

Build each with `P` primitives in the same toon kit.

- **Exam table:** a cream box with a paper sheet (`#fff6e9`) over the top and a small pillow (`#a6dcc8`). Use for the Skills Station.
- **Stethoscope:** a torus (ink, `line 0.01`) hung on a coat-rack hook or round a character's neck (the same spot the collar torus uses now).
- **IV pole:** thin chrome cylinder (`#c0c6cf`), a cross bar, and an IV bag (translucent `meshToonMaterial` with `transparent opacity 0.75`, same as the lobby's bench shelf trick).
- **Anatomy poster:** a flat `P` plane on the wall with a simple heart or lung drawn as two `P` shapes in `#e86f5b` and `#f6a6a6`.
- **Crash cart:** a cream box with three drawers (ink outlines) and a `#d9463f` red stripe.
- **Hospital bed:** a cream frame with two rails and a mattress (`#a6dcc8`).
- **Privacy curtain:** a ceiling rail with a fabric panel in mint (`#a6e3d3`), pleated with three thin boxes.
- **First-aid box:** a wall-mounted cream box with a red cross (two thin boxes in `#d9463f`).
- **Skeleton on a stand:** cream capsules and spheres with ink outlines.
- **Monitor (ECG scoreboard):** a dark ink-screen box with a mint zig-zag line; use it as the timer or score display.
- **Weight scale, BP cuff on the wall, microscope on a bench, medicine cabinet, hand-sanitiser dispenser, exit sign.**

### 7.4 Characters and costumes

Keep the bean silhouette (it is the brand). Change the costume, not the body.
- **Learner (you):** scrubs top in the player's colour, a cream collar and an ink lanyard with a name badge (`P` box). Keep the briefcase swapped for a clipboard (`#f7d774` board with a cream sheet).
- **Partner:** same kit in the partner colour.
- **Evaluator / judge:** a cream lab coat (`#fff6e9`, `line 0.03`) over the bean, a clipboard in hand and reading glasses (reuse `JudgeBits`). Keep `JUDGE` position and the raised bench.
- **Coach (drill):** scrub top in `#a6dcc8` with a stethoscope around the neck.
- **Patient (optional, for scenarios):** a gown in `#9fd6e8` seated on the exam table. Do not show a face in detail; the bean face is enough.

All **(proposal)**. These are costume ideas, not a required design.

### 7.5 What not to invent

- Event names, point values, time limits, rubric bands and the official item bank. Use placeholders such as `EVENTS` and `RUBRIC` and load them from the friend's data.
- Official HOSA logo or colours. Keep the app's own look and mention HOSA only in text.
- Medical advice. Frame content as study practice for the competition.

---

## 8. Build checklist

1. Copy `globals.css` tokens with the HOSA palette and keep the same variable names.
2. Keep `layout.tsx` font setup (Archivo, optional Plex Mono).
3. Port `P.tsx`, `toon.ts`, `Character.tsx` (or a medical variant) as the 3D kit.
4. Build `RoomShell`, `WalkShell`, `LevelPicker`, `TeamPill` and the `BTN` / `CARD` constants first. Every other screen uses them.
5. Build the lobby (`World` + `Lobby`) with eight doors, labels and the bottom dock.
6. Build one walk-in room end to end (Rounds Ward) before the rest. Test: walk to a spot, activity appears, "Step back" resets, Lobby pill works, no clipping.
7. Add the flashcard and role-card patterns, then the timer and score form.
8. Only then add content, backend calls and grading.

---

