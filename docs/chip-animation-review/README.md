# Review: chip edge droplet animation

Status 2026-12-14: low-res preview and stills ready; the full render (8 s, 1920 wide, ~1 h 45 min on
the GPU) is on hold until this review is done. Source and scripts: `pe-hub/.claude/plans/chip-edge-animation/`.

## What it is

A 3D render of the edge of one of our step-emulsification chips. Oil comes along shallow channels
(junctions) from the oil main at the back, swells over a step into a deeper collection channel, and
snaps off as a droplet. 160 junctions run along the edge, each at its own point in the cycle. The
droplets jostle along the channel and out of frame. Not to scale overall, not a simulation; the
junction shape and the drop-forming cycle follow what we see under the microscope.

Already decided with Conor: satin drops with soft round highlights, no coverslip, shallow focus
(the far end blurs), white chip, the cycle timing and the junction shape.

## Files here

| File | What |
|---|---|
| `preview_0-94.mp4` | 4 s low-res preview of the motion, current look (amber drops) |
| `still_amber.png` | Full-quality still, current look |
| `still_teal_1f7a83.png` | Same frame, drops in brand teal `--color-accent` |
| `still_teal_4db8bf.png` | Lighter teal |
| `still_teal_80ccd1.png` | Lightest teal |
| `colours_sheet.png` | The four colours side by side (amber, teal 1f7a83 / 4db8bf / 80ccd1) |
| `still_closeup.png` | The close camera on the nearest junctions (option for a zoom-in) |
| `snap_frames.png` | 20 consecutive frames of one junction making a drop |

## What we need from you

Review the look and how it should sit on the site, before the full render. Please answer each:

1. **Where it goes.** The home hero slot (`content/site.ts`, `home.hero.media`) asks for a 4:3
   microscope clip with muted colour, and the hero already has the `Junction` SVG (a flow-focusing
   junction). This render is 16:9 and shows step emulsification. Is it the hero, the "One
   junction" section, `/technology`, or somewhere else? Does it replace or sit beside the SVG?
2. **Plain video or interactive.** A looping MP4/WebM, or a live 3D scene the visitor can rotate
   (three.js; the chip and junction meshes exist, the drop flow would need porting)? Our view: video,
   unless interaction earns its weight and load time.
3. **Colour.** `tokens.css` makes teal the droplet colour. Amber, one of the teals, or something
   else? Should the chip stay white, or match `--color-paper`? Should the oil in the channels
   differ from the drops? The background colour is easy to match to a token.
4. **Framing and camera.** Aspect ratio(s) needed (16:9, 4:3, a portrait crop for phones?). Keep
   this angle, change it, or add a slow push-in from the full edge to one junction (see
   `still_closeup.png`)? Should a headline sit over it, and if so where must it stay calm?
5. **Length and loop.** Does it need to loop seamlessly (not yet: the drop flow does not repeat)?
   8 s at 24 fps is the current plan; slow down or speed up?
6. **Delivery.** Target file size, formats (MP4 H.264 + WebM?), poster frame, a still for
   reduced motion, and any max width.
7. **Anything else** that would make it fit the site better (contrast, brightness, depth of field,
   amount of drops, labels or callouts).

Write answers in `feedback.md` next to this file. Short is fine. Changes to colour, framing or
camera are cheap before the full render and expensive after.

## Round 2 (after feedback.md)

Conor's picks: drops and channel oil #217b84, chip `light60` (translucent plastic), sharp focus (no soft blur), long lens from far back, softer highlights. Files: `round2_preview_0-94.mp4` (low res), `round2_still_wide.png`, `round2_still_close.png`, `round2_chip_options.png` (white / light40 / light60 / clear / frosted glass). The background still won't match `--color-paper-2` exactly; plan a CSS edge fade on the site.
