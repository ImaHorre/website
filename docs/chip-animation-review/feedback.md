# Feedback: chip edge droplet animation

Status 2026-12-14: reviewed against the v2 site draft. Changes below are for before the full render.

The site draft is a rough first pass: its copy and the `Junction` SVG describe flow focusing, but our
device is step emulsification. The render is right; the draft copy gets fixed later to match it. Plan
the media for the step device, not for the current text.

## 1. Where it goes

- Not the home hero. The hero is a quiet split layout with a hairline schematic; a busy render fights
  the headline and has no calm area for text.
- Wide shot: "Scaling by the chip, not the pump" (home). It shows exactly that section's point: many
  junctions in parallel on one edge. Beside or in place of the hairline plate figure.
- Close-up: "One junction, one droplet size" (home), once its copy describes the step. Keep the real
  microscope clip planned for that slot as well: render explains, clip proves.
- Push-in (wide to one junction): `/technology`, as a scroll-scrubbed section (see 2).
- Caption every use "Illustration, not to scale", in the same style as "Illustrative shapes, not
  measured data".

## 2. Plain video or interactive

Video. No three.js port. For the "zoom in on a junction" feel, render the push-in as its own clip and
scrub it with scroll in a pinned section, with short steps appearing beside it:
"Oil arrives", "Swells over the step", "Snaps off", "x160 along the edge".
Encode that clip with a keyframe every frame (or ship it as an image sequence) so scrubbing is smooth.

## 3. Colour

- Drops: teal `#4db8bf`. Reads as the brand teal and as liquid.
  - Amber: no, nothing on the site is amber; tokens make teal the droplet colour.
  - `#1f7a83`: exact token, but renders opaque and heavy, the drops look like plastic beads.
  - `#80ccd1`: too washed out against the chip.
- Oil in the channels: same colour as the drops (same fluid; the SVG uses teal for the dispersed phase too).
- Chip and background: `--color-paper-2` / `--color-paper-3` instead of pure white, so the video sits on
  the tinted sections with no visible box edge.
- Slightly less specular on the drops; the round highlights read as hard plastic at small sizes.

## 4. Framing and camera

- Keep the angle, with tweaks:
  - Drops fill about 60% of the frame and the step/junctions are squeezed top left. Pan towards the
    junctions or thin the drops so it reads less like a ball pit.
  - Longer lens from further back, so near and far drops look the same size. "Every droplet the same
    size" is the headline; the wide lens currently says the opposite.
  - Ease the depth of field a little. At 600 to 1200 px wide the far half turns to mush.
- Three clips: wide edge (current frame), close-up (`still_closeup.png`, the best image in the set),
  and the push-in between them.
- Keep the action inside the centre 4:3 of the 16:9 frame, so one render gives 16:9 for desktop and a
  4:3 or portrait crop for phones.
- No headline over the video. Any text sits beside it in the layout.

## 5. Length and loop

- Needs a seamless loop for the wide and close clips. Render about 9 s and crossfade the last 1 s into
  the first, or make the drop flow periodic.
- 8 s at 24 fps is fine. The pace in the preview is good; don't speed it up.
- The push-in doesn't loop (scroll drives it); 4 to 6 s is enough.

## 6. Delivery

- MP4 (H.264) + WebM (VP9 or AV1), 2 to 4 MB per looping clip, no audio track.
- Max width 1920 px (container is 1240 px; covers 1.5x screens).
- Poster frame per clip; the poster is also the still for `prefers-reduced-motion`.
- Phone versions: the 4:3 or portrait crop at 1080 px wide.

## 7. Anything else

- Labels go in HTML over the video, not baked in: hairline leaders in the `Junction` SVG style
  ("Oil supply", "Step", "Droplet forms", "Collection channel") and a mono note like
  "160 junctions, one edge". Sharp, editable, accessible. They need a still camera during labelled
  clips, or the camera path exported with the render.
- No scale bar or micron numbers: the render isn't to scale.
- Follow-up for the site (not the render): rewrite "One junction" steps and the hero `Junction` SVG
  for step emulsification.

## Open questions

- Wide shot beside the hairline plate figure, or replacing it?
- Is the scroll-scrubbed push-in on `/technology` wanted for launch, or later?
