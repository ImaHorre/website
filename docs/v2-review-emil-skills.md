# v2 draft: review with Emil Kowalski's skills

Skills used from [emilkowalski/skills](https://github.com/emilkowalski/skills): `review-animations` (with `STANDARDS.md`), `emil-design-eng`, `break-ui`, `fix-layout-shift`, `animation-performance`, plus the UI and performance cheatsheets.
Not applicable to this site: gestures, toasts/Sonner, popover origin (the only popover is Astryx's own `Selector`), drag, Expo/Swift.

**How it was checked.** I measured everything here rather than reasoning from the code.
- **Motion:** the hero animation was paused and stepped frame by frame through the Web Animations API, and checked for whether it keeps running off-screen and under reduced motion.
- **Layout shift:** every route was loaded on Slow 4G with the cache disabled (and 4× CPU throttling on mobile), at 390px and 1440px, with a `layout-shift` observer installed before any page script ran.
- **Worst-case data:** entered through `content/site.ts` on a scratch copy (the repo was untouched), then viewed at 320px, 1440px and at 200% text size.

Per the skills, this is a report. Nothing has been fixed yet.

---

## 1. Findings

| # | Before | After | Why |
|---|---|---|---|
| 1 | Junction loop: `.j-neck` scales to full length by 80% of the cycle, sits still, then snaps back while a full-size droplet appears at the outlet (`app/globals.css:419-457`, `components/site/Junction.tsx:35-41`) | One choreographed cycle: the neck tip swells into a bulb, a droplet circle starts at the tip at `scale(0.6)`, grows and travels out with `cubic-bezier(0.77, 0, 0.175, 1)` (on-screen movement), and the neck retracts as it separates. The train behind it stays `linear`. | The pinch-off is the thing the drawing exists to explain, and right now it doesn't happen: the droplet comes from nowhere and the neck jumps. Frames at 1190 ms → 1210 ms show the snap. |
| 2 | Droplet `r="15"` (30 px across) formed from a 20 px-tall neck tip (`Junction.tsx:35,40`) | Droplet diameter at or just above the orifice width (≈ r 11–12), neck tip the same height as the orifice | Physically wrong for flow focusing; an engineer will notice the volume doesn't add up. |
| 3 | 9 CSS animations keep running when the hero is off-screen (measured), and the loop has no pause control | Pause off-screen with an `IntersectionObserver` that sets `animation-play-state: paused` on the figure. Pause it on hover or focus, or add a small pause button. | `animation-performance`: CSS transforms on elements *inside* an SVG, and `stroke-dashoffset` on `.j-flow`, repaint every frame in Chrome rather than compositing. They're cheap but not free, and they burn battery for nothing off-screen. WCAG 2.2.2 also requires a way to pause motion that runs longer than 5 s. |
| 4 | `.btn:active { transform: translateY(1px) }` with no transition (`globals.css:300-302`) | `.btn { transition: transform 160ms var(--ease-out), background-color …}` and `.btn:active { transform: scale(0.97) }` | "Buttons must feel responsive." An untransitioned 1 px nudge reads as a glitch; a 0.97 press reads as the button listening. |
| 5 | `.btn` and link colour transitions use `var(--ease-out)` (`globals.css:291-294, 207, 336`) | `ease` for hover and colour changes | Standards: hover and colour use `ease`; `ease-out` is for things entering. Minor. |
| 6 | `.btn:hover` background change isn't gated (`globals.css:296`) | Wrap the hover colour in `@media (hover: hover) and (pointer: fine)` | On phones, the tapped button stays in its hover colour after the tap (sticky hover). |
| 7 | Global reduced-motion rule sets every transition to 0.01 ms (`globals.css:1029-1036`) | Keep the junction stopped and drop movement, but let colour and opacity transitions run at about 150 ms | "Reduced motion means gentler, not zero." Colour fades help comprehension and don't trigger vestibular issues. |
| 8 | At 320px the nav overflows: the Menu button sits at x = 375, off-screen (`globals.css:169`, `Nav.tsx`) | Below about 360px, hide the nav Contact button (it's in the menu sheet and the hero anyway), or use a shorter wordmark. Give `.nav__menu` `flex-shrink: 0`. | `break-ui`: 320px is a real width (iPhone SE with zoom, small Androids). The only way into the menu is unreachable. |
| 9 | At 200% text size the nav overflows: Contact and Menu both go off-screen | Same fix as 8, triggered by an em-based breakpoint (`@media (max-width: 30em)`) so it responds to text size, not just viewport width | Users who enlarge text lose the navigation entirely. |
| 10 | Contact page: one long email in the `<dl>` widens the whole column, so the h1, the sentence and the form clip at 320px and at 200% text (`globals.css:998`) | `.contact-aside { min-width: 0 }` and `.contact-aside dd { overflow-wrap: anywhere }` | Signature "email runs past the edge": the address has no break points, and the grid item's `min-width: auto` lets it set the column width. It happens with today's real addresses at 200% text, not only the worst case. |
| 11 | Placeholder ledger rows use `--color-slot-rule` for text: **2.06:1** contrast on paper (`globals.css:638-641`, `tokens.css:38`) | Text in `--color-muted` (6.5:1), and keep the hatched background as the "not filled" signal | Fails WCAG AA (4.5:1). The visual cue doesn't need to be the text colour. |
| 12 | Junction labels are `font-size: 11px` in a 560-unit viewBox, which renders at about **6.5 px** on a 390px phone (`globals.css:429`, `Junction.tsx:46-52`) | Below 600px, hide the in-SVG labels and render them as an HTML caption list under the figure, or switch to a taller mobile viewBox with labels at 18–20 units | Unreadable on phones; the labels are what make the drawing explain anything. |
| 13 | /contact CLS 0.0018 (mobile) and 0.0002 (desktop): the `<dl>` and form move at about 4 s, when Astryx's `<Theme>` hydrates and puts `data-astryx-theme` on `<html>`, which switches on its scoped reset | Put `data-astryx-theme="neutral"` on `<html>` server-side in `app/layout.tsx` (so the reset applies from first paint on every page), or move the `<Theme>` to the root layout | `fix-layout-shift`: fix the cause (styles that change after hydration), don't mask it. The number is tiny but it's the only shift on the site, and the same mechanism will bite when Astryx is used elsewhere. |

## 2. Verdict by impact

**Feel-breaking:** #1 (the pinch-off snaps and droplets come from nowhere) and #2 (the geometry is wrong). These are in the hero, the first thing anyone sees, and they undercut the "we understand droplets" message.

**Broken at real sizes:** #8, #9 and #10. The nav and the contact page fail at 320px and at 200% text, and #10 happens with today's data.

**Accessibility:** #11 (contrast), #12 (unreadable labels on mobile), #3 (no pause on a loop longer than 5 s) and #7.

**Performance:** #3 (runs off-screen; SVG child transforms and dash offsets repaint every frame). Measured layout shift is otherwise excellent: **0.0000 on every route at both widths except /contact (#13).**

**Polish:** #4, #5 and #6.

**Decision: Block.** Under `review-animations`, #1 is a feel-breaking regression (motion that comes from nowhere). The fixes are small: everything above is an afternoon's work, and #1, #2 and #12 can be done together as one rework of `Junction.tsx`.

## 3. What passed

- **Layout shift:** CLS 0.0000 on /, /technology, /applications and /about on Slow 4G, cold cache, at 390px and 1440px. Fonts are self-hosted with matched fallbacks, every media slot reserves its aspect ratio, and Hairline's figure renders a 5:4 box on the server.
- **Motion budget:** no `transition: all`, no `scale(0)`, no `ease-in`, no layout properties animated, nothing over 300 ms on UI, no hover motion, no animation on keyboard actions. The mobile menu opens with no animation, which is right for navigation.
- **Reduced motion** is honoured: 0 running animations under `prefers-reduced-motion: reduce`. Hairline's figure rests too.
- **Worst-case data, held up:** a long hyphenated Polish name with diacritics, a three-line role, long project titles with parentheses, a long field name with a status chip, a long roadmap stage, a one-letter-style name ("Jo") with an empty detail field, and a missing email or LinkedIn (the line is omitted, with no orphaned separator). All wrap cleanly at 320px and 1440px, and chips stay on one line.
- **Tabular figures and tight display tracking** are already in place (`.measured`, `--tracking-display: -0.03em`), and body text is capped at about 62ch.

## 4. Where Emil's rules and the Hallmark theme disagree

- **Borders vs shadows.** Emil prefers soft, semi-transparent shadows to solid borders. The Console theme is built on 1px hairline panels with no shadows. The theme choice is deliberate and consistent, so I'd keep the hairlines. If it reads as too flat once real photos are in, the change is to make the borders semi-transparent (`color-mix(in oklab, var(--color-ink) 12%, transparent)`) rather than add shadows.
- **Stagger on entrance.** Emil suggests 30–80 ms staggers for group entrances; Hallmark allows at most one reveal per page and none in this theme. No entrance animations is the right call for a technical site, so nothing to change.

## 5. Not covered

- `interrupt-ui` (nothing in the draft is interruptible motion beyond CSS colour transitions) and `mobile-native` beyond the sticky-hover point (#6).
- Real-device testing: everything above was measured in headless Chromium. Safari's SVG animation cost in particular should be checked on an iPhone.
