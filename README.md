# ShareIt reactions - preview

A standalone preview of a redesigned reaction control for Class Organizer ShareIt.
One card, one control. Nothing else on the page.

This is a preview. Nothing in `classorganizer.online` was touched, and none of this
code is in his app: it is a separate Vite site deployed to GitHub Pages.

## The four things the current build got wrong, and the rule that replaces each

1. **The leading mark changed per card** (a heart on one, a rocket on another, the word
   LIKE on others). Now one rule decides it, for every card, in `lib/use-reactions.ts`:
   your own reaction if you reacted, otherwise the reaction with the most reactors,
   ties going to the reaction that arrived first, and a neutral plus when there are none.
   The name of the leading reaction is written next to the mark, so the mark is never
   a guess.
2. **The dock opened upward over the card and covered the "Linked to" line.** The dock
   now opens *inside* the pill, in the card's own footer band. Nothing under it moves and
   nothing is covered, because the control never leaves its row.
3. **"Recently" on every row of the who-reacted panel.** Every row now prints a real
   relative time from the reaction's own timestamp (`just now`, `11 min ago`, `3 h ago`,
   `yesterday`), refreshed on a 15 s tick.
4. **The avatar cluster disappeared on phone.** The same cluster is rendered at both
   widths; the count and the cluster are one button that opens the panel.

## Interaction

- **Pill (idle)** - flat rounded pill, hairline border, circular reaction mark on the left.
  Tap it anywhere to open the dock; the cluster and count on the right open the panel.
- **Dock** - the seven marks bloom out of the leading circle with a staggered spring, and
  the leading circle previews whatever you hover.
- **Cursor** - each mark is driven by its distance from the pointer (`useSpring` on a
  motion value): the mark under the cursor scales to 1.36 and lifts 6 px, its neighbours
  follow with less of both.
- **Pick** - the chosen mark flies into the leading circle on a spring, the circle pops,
  the count rolls like an odometer and the new avatar pops into the cluster.
- **Who reacted** - centred dialog on desktop, bottom sheet on phone (drag down to close,
  no X), tabs filter by reaction, rows stagger in.

Springs live in one file (`src/lib/springs.ts`) so the whole control moves with the same
physics vocabulary. `prefers-reduced-motion` replaces springs with short durations and
skips the flying mark.

## Stack

TypeScript, Vite, Tailwind, Framer Motion, React 18, Lucide glyphs.

```
react          18.3.1     react-dom      18.3.1
framer-motion  11.18.2    lucide-react   0.400.0
vite           7.3.8      @vitejs/plugin-react 4.7.0
typescript     5.9.3      tailwindcss    3.4.19
postcss        8.5.35     autoprefixer   10.7.1
```

## Files

```
src/App.tsx                     page shell: one card, centred
src/components/ShareCard.tsx    the card that holds the control (minimal, for context)
src/components/ReactionControl.tsx  pill, dock, dock marks, the flying pick
src/components/AvatarStack.tsx  who reacted, on the pill
src/components/CountRoll.tsx    the count, rolling
src/components/WhoReactedPanel.tsx  dialog on desktop, sheet on phone
src/lib/reactions.tsx           the seven reactions, glyphs, tints
src/lib/use-reactions.ts        state + the leading-mark rule
src/lib/data.ts                 demo people and seeds
src/lib/springs.ts              spring presets
src/lib/time.ts                 relative time, clock tick, mobile breakpoint
src/index.css                   theme tokens (Class Organizer palette), base styles
```

## Run

```
npm install
npm run dev       # http://localhost:5173/shareit-reactions/
npm run build     # typecheck + build to dist/
npm run preview   # serve the build on :8902
```

Seeds for the demo state: `?seed=empty`, `?seed=one`, `?seed=two` (default), `?seed=three`,
`?seed=picked`.

## QA scripts

`states.mjs` writes the state screenshots, `record.mjs` writes the interaction recording
frames. Both drive the built site with the system Chrome through `puppeteer-core`
(dev only; nothing from that toolchain is in the bundle).

## Security

- Production dependencies: `npm audit --omit=dev` reports **0** vulnerabilities.
- `npm audit` on the full tree reports 9 high, all inside the screenshot toolchain
  (`puppeteer-core` and its helpers: `basic-ftp`, `extract-zip`, `proxy-agent`,
  `chromium-bidi`, `zod`). None of it is bundled or served.
- The built bundle contains no `eval`, no `new Function`, and no outbound URLs
  (only XML namespace strings and one React error-decoder link).
- The page loads nothing from a third party: no fonts, no analytics, no images.
- `index.html` ships a CSP meta tag: `default-src 'self'`, `script-src 'self'`,
  `object-src 'none'`, `base-uri 'none'`, `frame-ancestors 'none'`.
- No secrets, no tokens and no API keys in the repo or the bundle.
