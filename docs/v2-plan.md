# Peak Emulsions website v2: review, plan and first draft

Branch: `claude/keen-gates-yqc5ur` · Status: first draft built and running · Date: 12 Dec 2026

---

## 1. The five tools: what they are and what each does here

| Tool | What it is | Role in this build |
|---|---|---|
| **Hallmark** (Together AI, `Nutlope/hallmark`, MIT) | An agent "design skill" that keeps AI-built pages from looking generic. It deals a visual theme, enforces a floor of hard rules (tokens only, focus states, reduced motion, no invented metrics or logo walls, no eyebrow labels, about 80 words per screen) and has `audit` and `redesign` modes. | **The design system and art direction.** I used its *redesign* flow (keep content and wiring, change the system and composition) and its **Console** theme in the light "paper" colourway: hairline panels, Host Grotesk with Atkinson Hyperlegible Mono for measured values, one signal colour. Peak's teal `#1f7a83` stays as that signal, because a redesign keeps the brand. The token file and the stamp at the top of `app/globals.css` follow its format. |
| **Astryx** (Meta, `@astryxdesign/core`, MIT, public beta) | Meta's open-source React design system: 150+ accessible components, CSS-variable theming, a CLI and an MCP server for agents. | **Interactive controls.** The contact form uses Astryx `TextInput`, `Selector`, `CheckboxList`, `TextArea` and `Button`. Its theme variables are mapped onto our tokens in `globals.css`, so it matches the rest of the site. Marketing layout stays in our own CSS, because Astryx is built for app UI. |
| **Hairline** (`@lucasmarkes/hairline`, MIT) | 33 isometric line drawings that react to the pointer, plus agent skills (`hairline-create`, `hairline-adopt`) for drawing new ones in the same style. | **Technical illustration.** The "Scaling by the chip" section uses the `Terrain` figure (a field of identical units) to stand for the parallel-junction plate. It is coloured through the `--hairline-*` tokens. Next step: a custom figure of the real plate, made with `hairline-create`. |
| **21st.dev** (21st MCP, formerly Magic MCP) | A registry of 12,000+ community React/Tailwind components that agents can search and install through an MCP server (needs an API key). | **Not used yet. This environment blocks `21st.dev`**, so I couldn't search or install from it. The plan below names the components I'd pull from it once the host is allowed and a key is added. The draft does those parts by hand. |
| **Unslop** (agent skill, several MIT versions) | A writing skill that finds and removes AI-writing patterns (inflated claims, "seamless/cutting-edge", rule-of-three padding, em-dash habits) and can rewrite in a set voice. | **Copy.** All site copy was rewritten under its rules ("crisp" preset) and lives in one file, `content/site.ts`. Example: *"Precision mixing at scale … Enabling consistent, stable, and energy-efficient production of advanced formulations"* became *"Every droplet the same size. We build microfluidic chips that make uniform droplets, then scale them up."* |

Note on the name "Hairline": two projects use it. I picked Lucas Marques' line-figure library because it is a visual tool that fits a hardware company. The other one, a skill family in `Sma-Das/skills`, covers UI polish and a Go/Svelte stack and doesn't fit here. Tell me if you meant that one.

---

## 2. Review of the current site (v1)

Checked by building it, running it and taking desktop and mobile screenshots of every route.

### Broken
1. **The production build fails.** `next build` stops on a lint error in `components/sections/ContactForm.tsx:293` (an unescaped `'`), so the site can't be deployed from the repo as it is. *(Fixed.)*
2. **No images or video ship.** `public/` isn't in git, so the logo, hero video (`/images/hero_video.mp4`) and all team photos return 404 or 400. The header shows a broken-image icon where the logo should be.
3. **Two of the four nav links go to 404s**: `/markets` and `/technology` were never built.
4. **The contact form doesn't send anything.** It waits 1.5 s, logs to the console and tells the visitor *"We've received your message and will get back to you within 24 hours."* Every enquiry sent through it so far has been lost.
5. **About page** nests a `<main id="main-content">` inside the layout's `<main>` (duplicate id, invalid landmarks). It also reuses Nastasia's photo for two other people, lists "Mikkel CHANGE", and shows "Advisor 1", "Advisor 2" and "Director 1".
6. React warns about duplicate keys in the footer (three links with `href="#"`). Careers, White Papers, Case Studies, News, Privacy and Terms are all dead `#` links.

### Credibility problems (matter most for a deep-tech startup)
- **"Trusted by industry leaders"** over six grey "Partner N" placeholders. A visitor reads that as a claim, and there's nothing behind it.
- "Case study" links that go nowhere, and "scales seamlessly from laboratory R&D to full industrial production" while the prototype is still in development. An informed buyer or investor will notice the gap.
- Nothing shows the technology. There's no diagram, no chip and no droplets. The one visual (the hero video) is missing.

### Design
- A generic SaaS template: centred hero, blurred colour blobs, "Problem / Solution" pills in red and teal, four icon cards (one left alone on a second row), and Inter for everything.
- Colours are hard-coded hex values in components (`#1f7a83` appears literally in the About page) instead of tokens.
- Hover effects use `hover:scale-105` and `transition-all`, which feels dated and costs performance.

### Worth keeping
- The teal brand colour, the clear market list (pharma, cosmetics, food, chemicals), and the technical claims: monodispersity, low energy, fewer stabilisers, modular scale-up.
- Content kept in typed files under `content/`, which makes the copy easy to edit.
- The skip link and the reduced-motion handling.

---

## 3. The plan

### Positioning
Peak is an early-stage hardware company. The site should be **honest about stage and specific about the method**:
- It should show the mechanism (a flow-focusing junction) instead of saying "precision".
- It should say plainly what runs today (a single-chip prototype), what's being built (the parallel imprinted plate) and what's next (pilot systems).
- It should list commercial projects and research collaborations as real slots that fill in when partners agree to be named, never as fake logos.
- It should have one action throughout: *talk to us about your formulation*. Audiences are formulation leads at companies, research partners and investors.

### Site map

| Route | Purpose | Status in draft |
|---|---|---|
| `/` | The pitch in one scroll: hero with the junction drawing, how it works, why uniform matters, scale-up, current work, roadmap, call to action | Built |
| `/technology` | The method in more depth: what sets droplet size, comparison with conventional mixing, scale-up, lab media | Built |
| `/applications` | The four fields, each with a status chip (Exploring / Research / Commercial project) and a photo slot | Built (replaces `/markets`, which now redirects) |
| `/about` | Team with portrait slots. Advisors render only once real names are added | Built |
| `/contact`, `/consultation` | Astryx form. Sends through the visitor's email app until a backend exists | Built (both routes kept) |
| `/news` or `/updates` | Milestones, grants, papers, events. Shows the company moving | Phase 2 |
| `/careers` | Only when hiring | Later |

### Design system (Hallmark)
- **Theme:** Console, paper colourway, with the brand teal as the only signal colour. Text is near-black on a cool near-white, panels are separated by 1px hairlines, and there's one dark band for the call to action and footer.
- **Type:** Host Grotesk 400/500 for everything a person reads. Atkinson Hyperlegible Mono only for measured or system values (e.g. `size = f(geometry, flow ratio)`; later, real droplet sizes with units).
- **Signature:** the animated flow-focusing junction in the hero. It shows the product doing its one job, it is built from the method itself rather than stock art, and it holds still for reduced-motion users.
- **Rules kept:** every colour goes through `app/tokens.css`, no invented numbers (the distribution chart is labelled *illustrative*), visible focus states, reduced-motion fallbacks, no eyebrow labels, `overflow-x: clip`.

### Components
- **Astryx:** forms now. Later, possibly `Tabs` or `SegmentedControl` on /technology to switch between W/O and O/W emulsions, and `Dialog`/`Lightbox` for microscope images.
- **Hairline:** `Terrain` now. Next, run `/hairline-create` on "a microfluidic plate of parallel flow-focusing junctions; hovering a junction makes it pinch off a droplet" to get a figure of the actual product. That needs the skill's own render check, which this session didn't allow me to run.
- **21st.dev, once enabled:** an animated number ticker for real metrics when you have them, a logo marquee that only appears once there are three or more approved partners, a timeline/changelog block for `/updates`, and a video-player block with poster and captions for the microscope footage. Each will be restyled to the tokens.
- **Unslop:** run a `cleanup --report` pass on any new copy before it ships, especially project descriptions you add.

### Media you'll need to supply (every slot is already in the page, with a written brief)
| Slot | Where | Brief |
|---|---|---|
| Microscope video loop | Home "One junction" | 6–10 s high-speed clip of droplets forming at the junction, muted, no audio |
| Chip / plate macro photo | /technology hero | Chip or imprinted plate on a dark bench, side-lit so the channels show |
| Rig overview video | /technology "In the lab" | 10–15 s pan of pumps, chip holder and collection |
| Microscope still | /technology | Collected emulsion showing uniform droplets |
| Fabrication photo | /technology | Hands loading a chip, or the cleanroom imprinting step |
| Four field photos | /applications | One per market (vial, cream, food emulsion, beads) |
| Team photo + 4 portraits | /about | Same light and crop for every portrait |
| Logo SVG | Header and footer | Replaces the drawn mark (`components/site/Wordmark.tsx`) |
| OG image 1200×630 | Link previews | Chip photo plus wordmark |

To fill a slot: put the file in `public/media/` and set `src` on that slot in `content/site.ts`. Videos get a pause button and respect reduced motion automatically.

### Facts only you can supply (all marked `TODO(Conor)` in `content/site.ts`)
- Commercial projects and research collaborations: type, field, and partner name if approved.
- Status per market (Exploring / Research / Commercial project).
- Roadmap dates.
- Mikkel's surname. Advisors and directors (real names, or the section stays hidden).
- Reply time you can commit to on the contact page. The draft says "usually within two working days".
- Company LinkedIn URL, privacy policy, company registration details, EU co-funding badge if it applies.
- Any measured numbers you're happy to publish (droplet size, CV %, throughput, energy per litre). These would replace the illustrative chart and go in the mono "reading" style.

### Phases
1. **Draft (done, this branch):** new system, five routes, real copy, media slots, working build.
2. **Material (you):** photos, video, logo, project list, dates. I then fill the slots, add measured readings and swap in a custom Hairline figure.
3. **Function:** a real form backend (a Next route handler sending through Resend, or Formspree) with spam protection, with mailto kept as the fallback. Add privacy policy, analytics (Plausible or Vercel Analytics), sitemap and robots, and the OG image.
4. **Growth:** `/updates`, case studies once a project can be published, 21st.dev components where they help, and a final Hallmark audit plus an Unslop report before launch.
5. **Cleanup:** delete the v1 components (`components/layout/*`, `components/sections/*`, `content/home.ts`, `content/about.ts`), Tailwind and its config once you approve the new direction. They are unused now but I left them in place so nothing is lost without your OK.

---

## 4. What changed in the code

- `app/tokens.css`: all colours, type, spacing, motion and Hairline colours.
- `app/globals.css`: base rules (Hallmark floor), components, and the Astryx-to-token bridge. Tailwind directives removed, so the site no longer uses Tailwind.
- `content/site.ts`: every word on the site.
- `components/site/*`: Nav, Footer, Wordmark, Junction (the hero drawing), Distribution, ScaleFigure (Hairline), MediaSlot, Cta, ContactForm (Astryx), ContactPage.
- `app/{page,technology,applications,about,contact,consultation}`: the pages.
- `app/layout.tsx`: fonts, metadata, a single `<main>`.
- `next.config.js`: `/markets` redirects to `/applications`. The `placehold.co` remote images are removed.
- `components/sections/ContactForm.tsx`: one-character lint fix so `next build` passes.

### Known limits of the draft
- `/contact` loads about 300 kB of JS because of Astryx. Fine for a form page, but worth watching. Astryx is also in beta, so pin the version.
- Astryx's `<Theme>` marks the `<html>` element while the form is mounted, so its scoped reset applies page-wide on /contact. I counter it where it showed (footer text). Check for this when adding Astryx elsewhere.
- Not yet run: Hallmark's own linter (`sloplint --render`), because this session didn't allow third-party scripts. The draft was checked by hand against its floor and with screenshots instead. Running it is the first step of the next session.
- 21st.dev unreachable from this environment (see section 1).

## 5. Running it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # passes
```
