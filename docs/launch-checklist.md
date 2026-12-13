# v2 launch checklist

Everything between the current draft and making v2 the official peakemulsions.com.
**Owner:** *Claude* = I can do it in a session · *Peak* = only you can supply or decide it.

## 1. Fix what the review found (Claude, about half a day)
- [ ] Rework the hero junction animation: a real pinch-off, correct droplet size, labels readable on phones, pause when off-screen, pause control
- [ ] Nav fits at 320px and at 200% text size
- [ ] Contact page: long email addresses wrap instead of overflowing
- [ ] Placeholder-row text contrast up to AA
- [ ] Button press feedback, hover colour gated to mouse users, gentler reduced-motion rule
- [ ] Apply Astryx's theme server-side (removes the only layout shift)

## 2. Content only you have (Peak)
- [ ] **Logo** as SVG
- [ ] **Media** (briefs are written in each dashed box): microscope droplet video, chip/plate macro photo, rig video, microscope still, fabrication photo, 4 market photos, team photo, 4 portraits
- [ ] **Projects:** for each, commercial or research, the field, and the partner name *only if they've agreed*
- [ ] **Market status:** Exploring / Research / Commercial project, for each of the 4 fields
- [ ] **Roadmap dates** you're happy to publish (or leave them out)
- [ ] **Team:** Mikkel's surname; advisors and directors (real names, or the section stays hidden)
- [ ] **Numbers** you're willing to publish: droplet size range, size spread (CV %), throughput, energy per litre. These replace the "illustrative" chart. Leave out any you can't stand behind.
- [ ] **Reply time** you can actually keep (the draft says "usually within two working days")
- [ ] **Company details:** registered name and number, address, LinkedIn URL, EU/grant funding badge if any applies
- [ ] **Sign-off on the copy** by both founders

## 3. Make it work for real (Claude, with your decisions)
- [ ] **Contact form backend.** Decide: Resend (needs an API key), Formspree (no code, free tier), or keep email-only. Add spam protection. Test that an enquiry actually arrives in your inbox.
- [ ] **Privacy policy** page. Required once the form collects names and emails (GDPR).
- [ ] **Analytics.** Decide: none, Plausible, or Vercel Analytics. All three are cookieless, so there's no cookie banner.
- [ ] **SEO basics:** sitemap, robots.txt, favicon, share image (1200×630), page descriptions (drafted), 404 page
- [ ] **Swap in media** as you send it; compress images, and add posters and pause controls to videos

## 4. Quality pass before launch (Claude)
- [ ] Hallmark linter run (not yet run; it needs permission to run its script) and fixes
- [ ] Unslop report on the final copy, including anything you add
- [ ] Lighthouse: performance, accessibility, SEO
- [ ] Every link and email address clicked
- [ ] Check on a real Android phone and a real iPhone (Safari renders the animation differently)
- [ ] Delete the unused v1 code (old components, Tailwind) and pin the Astryx version

## 5. Go live (together)
- [ ] **Hosting.** Where does peakemulsions.com live today, and who controls the domain's DNS? Vercel is the natural fit for this Next.js site.
- [ ] Deploy a **preview URL** first, and share it with the team and maybe one friendly customer for feedback
- [ ] **Redirect old URLs** from the current live site, so existing links and Google results don't 404
- [ ] Merge the branch to `main` through a pull request
- [ ] Point the domain at the new site; check HTTPS and the www/non-www redirect
- [ ] Submit the sitemap to Google Search Console
- [ ] Send a test enquiry through the live form

## After launch
- [ ] `/updates` page for milestones, grants, papers and events
- [ ] First case study once a partner agrees to be named
- [ ] Custom Hairline figure of the actual plate
