# Moto IQ — quiz web app (RideWise)

Project brief for Claude Code. Put this file in the repo root as `CLAUDE.md`.
Talk to the user (Orli, the designer and owner) in Russian. All UI copy is in English.

## What we are building

A mobile-only web quiz for the RideWise moto community. The player sees 16 pictures,
one at a time; each picture hints at a motorcycle brand; the player types the brand.
At the end the answers are sent once, scored on the server, and results are announced
later in a Telegram channel. It is a one-off community event, not a product.

Flow: `Intro → Name → Question 1…16 → Counting (GIF interlude) → Done`.
Any viewport wider than a phone shows a separate "Phone only" screen instead.

## Hard rules

- **The design in Figma is the source of truth.** Do not invent layouts, colors, sizes
  or copy. If something is missing in Figma, ask instead of guessing.
- **Only the 14 color tokens and 10 text styles below.** No other colors or font sizes.
- **Correct answers never go into the repo or the client bundle.** They live only in
  the database and are checked on the server. Do not ask for them, do not hardcode them.
- **Hint images are named `01`…`16` with no brand names** — in file names, alt text,
  code comments and commit messages.
- **The keyboard is the native system keyboard.** The `Keyboard (system)` and
  `Status bar` components in Figma are references only — never build them.
- **Work in phases, stop after each one** and wait for Orli's approval on the deployed
  preview link before starting the next phase.
- Everything must stay on free tiers.

## Stack

- Vite + React + TypeScript
- Tailwind CSS v4 (tokens as CSS variables in `@theme`)
- Motion (`motion/react`) for all animation
- `canvas-confetti` for the Done screen
- Inter, self-hosted in the repo (weights 400, 700, 900) — no Google Fonts request
- Hosting: Cloudflare Pages (build `npm run build`, output `dist`)
- Backend (phase 4 only): Supabase (Postgres + RLS + a server-side scoring function)

## Phases

0. **Scaffold + deploy.** Empty project, Cloudflare Pages connected, preview link works
   on a phone.
1. **Design system.** Tokens, fonts, every component with every state, plus a
   `/styleguide` page that mirrors the Figma `Components` frame one-to-one.
2. **Static screens.** All screens navigable end to end, real hint images and the GIF
   in place, buttons and inputs change state, Back works. Nothing is saved or sent.
3. **Animation.** Counting interlude, confetti on Done, screen transitions.
4. **Integration.** Local progress persistence, Supabase submit, server scoring,
   error handling, image loading states, repeat-visit handling.
5. **QA** on real iPhone and Android.

## Figma

- File key: `0f860BKKSFxYL34tcQouV1`, page **«Квиз»** (page id `50:40`).
- Read it through the Figma MCP (`get_design_context`, `get_screenshot`,
  `get_variable_defs`). All colors are bound to variables and all text uses text
  styles, so the tools return token names.

Screens (390 × 844):

| Screen | Node id |
|---|---|
| 01 Intro | `58:311` |
| 01b Name — empty | `60:384` |
| 01b Name — typed | `60:466` |
| 02 Question — empty (question 1) | `51:303` |
| 03 Question — typed (question 7) | `51:405` |
| 04 Question — last (question 16) | `51:507` |
| 04b Counting, keyframes 1 → 5 | `68:467`, `68:480`, `71:471`, `63:474`, `71:482` |
| 05 Success (Done) | `51:609` |
| 00 Desktop — mobile only (1440 × 900) | `63:590` |

Other frames: `Components` `51:138`, `Motion spec` `68:493`,
`Hint images — to approve` `51:626` (image frames inside are named `01 – hint` … `16 – hint`).
Ignore the frame `BEFORE — snapshot…` (old screenshots).

## Color tokens (Figma collection `Colors`)

| Token | Hex | Used for |
|---|---|---|
| `white` | #FFFFFF | primary text, chips, toast |
| `black` | #000000 | text on lime / white |
| `gray/900` | #171717 | page background |
| `gray/800` | #232323 | surfaces: cards, inputs, photo slot |
| `gray/600` | #3A3A3A | borders, upcoming progress, dividers |
| `gray/400` | #7A7A7A | placeholder / muted text |
| `gray/300` | #B2B2B2 | secondary text |
| `lime/500` | #C7FF00 | accent: headlines, primary button, focus ring, done progress |
| `green/500` | #71E200 | answer side of the example card |
| `pink/500` | #FF2E94 | stickers, avatar |
| `orange/500` | #FF6600 | chips |
| `red/500` | #FF3B3B | error (input border, toast bar) |
| `yellow/500` | #FFD600 | confetti only |
| `blue/500` | #00CCFF | confetti only |

Pressed primary button = `lime/500` at 80 % opacity. Skipped progress segment =
`lime/500` at 35 % opacity.

## Text styles (Inter)

| Style | Weight / size | Line height | Tracking |
|---|---|---|---|
| Display 72 | Black 72 | 92 % | −5 % |
| Heading 44 | Black 44 | auto | −5 % |
| Title 24 | Black 24 | auto | −3 % |
| Label 16 | Black 16 | auto | −2 % |
| Subtitle 20 | Bold 20 | 120 % | −2 % |
| Body Bold 16 | Bold 16 | auto | 0 |
| Caption Bold 13 | Bold 13 | auto | 0 |
| Body 16 | Regular 16 | 140 % | 0 |
| Caption 13 | Regular 13 | auto | 0 |
| Key 22 | Regular 22 | — | keyboard reference only, do not use |

Radius: 8 on controls and cards, 4 on chips and stickers, 12 on the contact card,
16 on example / GIF cards. Side padding 20. Controls are 56 high.

## Components and states

| Component | Node id | Variants |
|---|---|---|
| Button | `51:154` | Primary: Default, Pressed, Disabled, Loading · Secondary: Default, Pressed, Disabled |
| Input | `51:169` | Empty, Focused, Typing, Filled, Error |
| Progress segment | `51:175` | Done, Current, Upcoming, Skipped |
| Top bar | `51:184` | Back = True / False (counter on the right) |
| Photo | `83:638` | Default, Loading, Error (with Reload) |
| Toast | `63:466` | Error, Info — white card, colored bar on the left |
| Link row | `83:488` | Telegram, Instagram |
| Example card | `83:607` | Picture, Answer |
| Chip `51:188` · Sticker `51:190` · Info card `51:192` · Avatar `83:489` · Contact card `83:494` · QR slot `83:525` · GIF card `83:608` | | single |

## Screen behavior

**Intro.** Headline, short description, the example card pair (picture tilted left,
answer tilted right, overlapping), the "No cheating" card, `Start` (always enabled).

**Name.** `← Back` to Intro, no counter. Input is auto-focused. `Next` is Disabled
while the field is empty or whitespace. Trim; max 40 characters.

**Question.** `← Back` is hidden on question 1. Counter `N / 16`, the number in
lime. Progress: 16 segments — answered = Done, skipped = Skipped, current = Current,
rest = Upcoming. The photo takes all free height above the answer row. Input is
auto-focused on every question so the keyboard stays open; the layout must not jump
when the keyboard opens (use `dvh` / `visualViewport`). Return key = the button.
Button: empty input → `Skip` (Secondary); text → `Submit` (Primary); on question 16
with text → `Finish`. Back opens the previous question with its saved answer,
editable. Preload the next image while the player types.

**Counting.** Plays automatically after Finish, see Motion. In phase 4 the submit
request happens during this screen.

**Done.** Confetti, headline, channel card, contact card with two link rows
(Telegram `@catlives6`, Instagram `orli.korob`). No way back into the quiz.

**Desktop.** Shown instead of the app on anything wider than a phone
(threshold ~ 520 px width): "Phone only." + QR code of the current URL.

## Copy (verbatim)

- Intro: `RideWise` · `Moto IQ` · sticker `16 brands` · `We’ll show you 16 pictures. Each one hints at a motorcycle brand.` / `Guess it and type the name.` · `No cheating.` / `We can’t check. But it’s way more fun to play it out with each other than with AI.` · `Start`
- Name: `😈` · `Who’s playing?` · `Type your name or team name. It goes into the results table.` · placeholder `Name` · `Next`
- Question: `← Back` · `What brand is this?` · placeholder `Brand` · `Skip` / `Submit` / `Finish`
- Counting: sticker `hold on` · `Counting` · `Sending your answers...`
- Done: chip `16 / 16` · `Done.` · `Answers are in. No edits now.` · `We’ll announce the results a bit later in our Telegram channel:` · `@motoMentor` · `Btw, I’m Orli` · `Senior Designer here 🤟` · `Need some Design? Lets chat!`
- Desktop: `📞 Phone only.` · `This quiz works on mobile devices only.` / `Open this page on your phone.` · `Scan to open on your phone`
- Toast error: `Couldn’t send your answers. Check the connection and try again.` · button `Retry`
- Photo: `Loading…` / `picture is on its way` · `No picture` / `The image didn’t load.` / `Reload`

Always re-read copy from Figma before building a screen — Orli edits it.

## Motion (phase 3)

Counting interlude — the Figma prototype flow "Counting animation" is the reference:

1. GIF card starts below the screen, tilted +8°.
2. 0.2 s later it rises to its spot in the upper half: 0.7 s, gentle spring, tilt +6°.
3. Sways back and settles at −4°: 0.6 s, gentle spring; the `hold on` sticker appears.
4. `Counting` and the caption fade in: 0.45 s ease-out. The three dots loop.
5. Hold ~2.5 s while the GIF loops (minimum; wait longer if the request is still running).
6. GIF card shrinks to nothing with a small spin, text fades: 0.4 s.
7. Cross-fade to Done: 0.3 s.

Done — `canvas-confetti`: two bursts from the bottom-left and bottom-right corners,
aimed up and inward, ~120 pieces each, colors `lime/500`, `pink/500`, `yellow/500`,
`blue/500`, `white`, small rectangles and circles, ~2.5 s. `Done.` pops in at the same
moment (scale 0.8 → 1). The static confetti layer in Figma is a mood reference only.

Respect `prefers-reduced-motion`: skip the bounce and the confetti.

## Integration (phase 4 — do not start earlier)

- Progress (name, answers, current index) is saved to `localStorage` after every
  step; a reload resumes where the player left off.
- One submit per player: `{ name, answers[16] }` into Supabase. RLS: insert only,
  no select / update / delete for the public key.
- Scoring runs in the database (function or view) against an answer-key table the
  client cannot read. Matching is case-insensitive, trimmed, with accepted aliases
  stored in the key table.
- Failed submit → error toast + `Retry`, answers stay in `localStorage`.
- After a successful submit, reopening the link goes straight to Done.
- Only the Supabase project URL and the publishable (anon) key go into the client
  env. The service-role key and the DB password never enter the repo or the chat.

## Performance

- Hint images: WebP, ~800 px wide, served from the repo; next image preloaded.
- No layout shift when images or the font load.
- Target: usable within ~1.5 s on a mid-range phone over 4G.

## Status (2026-12-18)

Phases 0–4 are built and live on ridewisegame.pages.dev (deployed from `main`).
Orli allowed pushing straight to `main` and asked for non-critical decisions to be
made without asking.

Decisions made in code (Figma wins over this brief where they differ):
- Example card radius 20 (Figma), not 16. Done avatar uses `pink/500` (Figma has
  `#FF95C9`, not a token).
- Hints are drawn from `src/hints.ts`, copied from the Figma hint frame: the hint's
  background fills the slot, the Figma 400 square is scaled to the slot's shorter side
  with pictures and Inter Black text in place; photos fill the slot (cropped).
- Skip on question 16 also finishes the quiz. `@motoMentor` links to t.me/motoMentor.
- Submit failure: error toast at the top + a Primary `Retry` button under the Counting
  text (the Toast component has no button in Figma).
- Screen changes cross-fade 0.3 s. Confetti only right after a submit, not on reopen.
- Confetti (Orli, 2026-12-18): the 96 pieces of the Figma Done layer, shot from the bottom
  corners so they all reach their Figma spot at 0.9 s, then settle and stay on screen. A tap
  pushes them away, tilting the phone slides them (iOS asks for motion access on the first
  tap), they bounce off the edges (`src/confetti.ts`; `canvas-confetti` removed). Under the content.
- Intro example cards fly in to their tilt, then sway very slowly up and down, one against
  the other (one smooth loop, 8 s); the sticker pops in, then gently pulses (Orli asked).
- Small phones: the Intro card stage, the Counting GIF stage and the Name headline shrink
  as a whole (`useFitScale`, transform) so nothing is cut and Start stays on screen;
  only 320 × 568 still scrolls a little.
- Done has no `16 / 16` chip any more; contact card 33 px from the bottom (Figma).
- Progress lives in `localStorage` (`motoiq:progress:v1`) with a random `clientId`;
  the database accepts one submission per `clientId`.

## Open items

- New hint images (landscape ~5:4, e.g. 1200 × 960) — convert with `npm run hints`.
- Supabase project + Cloudflare env vars — Orli sets them up (README → Supabase).
- The time of the results announcement (not shown on the Done screen yet).
- Not designed yet: confirm-before-Finish dialog, name-taken error, "quiz is over" screen.
