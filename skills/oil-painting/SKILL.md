---
name: oil-painting
description: >-
  Builds oil painting animations and videos in code: thick impasto paint with height and light, knife and brush strokes
  that follow the shapes, canvas, picture frames, and a brush that paints the scene live, exported as MP4 (vertical
  9:16 or any size). Use when something should look like an oil painting, impasto, palette knife or a canvas that is
  painted on camera, or when the user asks for óleo. Not for watercolour, for swirling post-impressionist strokes in
  bold outlines, or for filters over photos.
license: MIT
metadata:
  author: Ricardo Xalma (CostaCX)
  version: "1.0.0"
---

# Oil Painting

Oil is **matter**. The picture is made of paint before it is made of things. You only place colours, and `assets/oil.js` paints them with strokes that have height. `assets/stage.js` is the clock, and `assets/scene.js` a finished example.

Answer, and write the lettering, in the user's language.

## The seven rules

1. **Think in patches, not in lines.** Each thing is a dark patch, a middle one and a small light one.
2. **The light comes from the upper left.** Put the light patch there, because the paint is lit from there too.
3. **Few details, and big.** Under 12 units a thing is one stroke, and it is lost.
4. **Colours with body.** Never pure black or pure white: a dark blue and a cream.
5. **Warm against cold.** If the light is orange, the shadows are violet.
6. **The background is painted too,** with two or three colours that change slowly.
7. **The hero has the strongest contrast,** and the rest is quiet.

## Steps

1. **Choose the picture:** one place, one hero and one light.
2. **Copy** `assets/` to a working folder. Rewrite `scene.js` for the user's subject: it is a CostaCX example, so change the picture, the words and the signature.
3. **Draw flat shapes** in `draw(t)`, from the back to the front. Do not draw strokes: the engine does it.
4. **If the painting is born in front of us,** put each part in a `reveal` with its way, and the `brush` at its `tip`.
5. **Contact sheet:** `python3 scripts/capture.py FOLDER sheet 1 3 5`. Look at one frame at full size too: `sheet 3 --size 1080x1920 --stills`.
6. **Video:** `python3 scripts/capture.py FOLDER video` writes `video.mp4` with sound. Watch it before delivering it.

`MANUAL.md` has every tool, a worked example and ready-made prompts. `examples/lemons.js` is that example, ready to copy over `assets/scene.js`.

## How it moves

- **Ten paintings per second.** The strokes tremble a little, as in films painted frame by frame.
- **Slow things look best:** light that changes, clouds, water, a head that turns.
- **The brush never jumps.** It goes from the end of one part to the start of the next one.
- **A change of weather** is a change of colours in the same shapes.
- **One long stroke** over everything is the best way to change the scene.

## Before rendering

- [ ] The picture is understood from far away, with the eyes half closed.
- [ ] The hero does not have the colour of what is behind it.
- [ ] Letters are at least 80 tall.
- [ ] The brush does not hide the hero for more than a moment.
- [ ] For vertical social video: nothing important in the bottom fifth, except feet and grass.

## Do not

- Copy a famous painting, or paint "in the manner of" a living artist.
- Draw outlines round everything. Contrast makes the edge.
- Use gradients in small things. They become grey.
- Leave "COSTACX", its robot or its website in someone else's video.

## Requirements

`pip install -r scripts/requirements.txt`, Chrome or Chromium, and ffmpeg. The font is included, so it works offline. It has the letters of the western European languages.
