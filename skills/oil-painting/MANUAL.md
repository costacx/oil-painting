# Mini manual

## 1. Paint your first picture

Copy the `assets` folder, and replace `scene.js` with this. It is also in `examples/lemons.js`:

```js
import { run, ease, ramp, pop, sway, mix } from './stage.js';
import { fill, line, disc, box, sky, at, tip, reveal, brush } from './oil.js';

// 1. flat shapes. The engine paints them: here there are only colours and places
const lemon = (x, y, r, s = 1) => at(x, y, () => { disc(0, 0, 84, '#d9971f', 62); disc(-8, -8, 74, '#f4c531', 52); disc(-26, -22, 36, '#fff0a0', 20); disc(82, 4, 16, '#d9971f', 12); }, { r, s });
const back = () => { sky([[0, '#1d3b4a'], [1, '#2f6470']], 0, 800); fill('M0 0H190Q150 420 0 640Z', '#3f8290'); };
const table = () => { fill('M0 780Q360 740 720 790V1280H0Z', '#c9d8dc'); fill('M0 960Q300 900 720 1010V1280H0Z', '#9fb6c4'); line('M120 800Q200 1000 160 1240M560 800Q500 1000 600 1240', '#7f9bb0', 14); };
const bowl = () => { disc(372, 1012, 250, '#6f8ba0', 34); fill('M130 800Q150 1000 300 1010H430Q590 1000 610 800Z', '#e9e4d6'); fill('M420 1006Q590 1000 610 800H520Q520 940 420 1006Z', '#a7a5ad'); disc(370, 800, 240, '#c9c4b8', 44); line('M170 870Q370 940 572 870', '#2f6fa8', 20); };
const fruit = (t) => { lemon(260, 762, -0.3); lemon(470, 770, 0.4); lemon(365, 700 - 500 * (1 - ease(ramp(t, 2.3, 0.35))), 0.1 + 2 * (1 - ramp(t, 2.3, 0.35)), t > 2.3 ? 1.06 : 0); fill('M130 806Q370 880 610 806Q600 850 580 860Q370 920 160 860Z', '#e9e4d6'); };

// 2. the order of the painter: behind, below, the bowl, the fruit, and one leaf at the end
const STEPS = [[0.1, 0.6, 'M20 80Q400 120 700 220Q300 330 20 420Q400 520 710 620Q360 700 10 760', 260, '#2f6470', back], [0.8, 0.5, 'M10 820Q360 800 710 880Q300 1000 10 1060Q400 1120 710 1210', 250, '#c9d8dc', table], [1.4, 0.4, 'M130 820Q380 780 620 850Q360 930 200 950Q400 1000 560 1000', 170, '#e9e4d6', bowl], [1.9, 0.35, 'M190 760Q360 660 560 760Q360 840 180 800', 220, '#f4c531', fruit]];
function draw(t) {
  for (const [s, d, way, wide, , shape] of STEPS) reveal(way, wide, ramp(t, s, d), () => shape(t));
  const leaf = pop(t, 2.9, 0.4); at(420, 640, () => { fill('M0 0Q30 -70 120 -66Q90 10 0 0Z', '#2f7a4a'); line('M4 -4L96 -56', '#9fd070', 8); }, { s: leaf, r: 0.06 * sway(t, 1.6) });
  const now = STEPS.find(([s, d]) => t >= s && t < s + d); if (now) { const [x, y] = tip(now[2], (t - now[0]) / now[1]); brush(x, y, now[4], { r: 0.55, s: 1 }); }
}
run({ draw, dur: 4.4, canvas: { wall: '#d8cfc0', frame: 'dark' }, sounds: [...STEPS.map(([s, d]) => [s, 'rub', 0.9, d]), [2.62, 'thud', 0.8], [2.9, 'pop', 0.6], ...[60, 64, 67, 72, 76, 79, 84].map((n, i) => [0.3 + i * 0.4, 'pluck', 0.6, n]), [3.3, 'bell', 0.5]] });
```

Look at it: `python3 scripts/capture.py FOLDER sheet 0.5 1.2 1.7 2.5 4.0`. Render it: `python3 scripts/capture.py FOLDER video`.

The picture is always 720 wide and 1280 tall, with (0, 0) at the top left. The frame covers 58 units on each side. Paths are SVG paths. Angles are in radians.

## 2. The tools

| Tool | What it does |
|---|---|
| `fill(d, color)` `line(d, color, width)` | a flat shape and a flat line, from an SVG path |
| `disc(x, y, r, color, r2)` `box(x, y, w, h, corner, color)` | an oval and a box |
| `sky([[0, color], [1, color]], y0, y1)` | colours that change from above to below |
| `word(text, x, y, size, color)` | thick letters |
| `at(x, y, () => { … }, {r, s, a})` | everything inside goes around (x, y), turned, sized, or half seen |
| `reveal(way, width, k, () => { … })` | what you draw is only painted where the brush has passed. `k`: 0 to 1 |
| `tip(way, k)` | where the brush is on its way |
| `brush(x, y, color, {r, s})` | the big brush, with its point at (x, y) |

**The picture:** `run({ draw, dur, sounds, canvas: { wall: '#5d6f68', frame: 'gold', gloss: 1, stroke: 1 } })`. `frame`: `'gold'`, `'dark'`, `'white'` or `false`. `gloss`: 0 is dry and 1.5 very wet. `stroke`: 1.5 for a rough painting, 0.7 for a careful one.

**Time:** `sway(t, seconds, late)` swings from -1 to 1 · `ramp(t, start, dur)` and `ease(x)` go from 0 to 1 · `pop(t, start, dur)` goes a little too far · `mix(a, b, k)` goes from one value to another

## 3. How it paints

The engine looks at your flat picture. Where there is nothing, it puts long strokes of the knife. Near an edge it takes smaller brushes, and turns them so that they follow the edge. So:

- **For more detail,** give more contrast to that place.
- **For less,** bring the colours nearer.
- **Where you draw nothing,** the canvas stays empty.

```js
const apple = (x, y) => { disc(x, y, 90, '#8c1f28'); disc(x - 10, y - 10, 74, '#c93a32'); disc(x - 30, y - 34, 26, '#f7a08a'); };
```

A dark patch, a middle one and a light one. That is an apple.

## 4. Paint it live

```js
const WAY = 'M20 100Q400 60 700 160Q300 240 20 320', k = ramp(t, 0.5, 0.8);
reveal(WAY, 210, k, () => sky([[0, '#3f86c9'], [1, '#f4e3bd']], 0, 420));
if (k > 0 && k < 1) brush(...tip(WAY, k), '#3f86c9');
```

The way is a zigzag, and its width must cover the space between its lines. With `k` at 1 everything is painted, also what the brush has not touched.

## 5. The sounds

Each sound is `[second, type, volume, more]`: `rub` with its seconds is a wet stroke. Give it the same length as its `reveal`. `sand` is rain, `pluck` and `glass` are music with their note, `pad` a long chord, and `pop`, `tap`, `thud`, `whoosh`, `bell`. Note 72 is a C.

## Prompts to copy

**A winery**
> Use the oil-painting skill. Vertical 10-second oil painting video: a brush paints a vineyard at sunset, then a bottle and two glasses on a table, and the wine goes up in the glasses. End with our name in thick paint. No prices.

**A portrait of a dog**
> Use the oil-painting skill. Paint my dog as an oil painting, sitting on a green armchair with a gold frame. I will describe it. It turns its head, and its tail moves.

**An art school**
> Use the oil-painting skill. An empty canvas becomes a still life in five steps: background, table, bowl, lemons and light. One brush does all of it.

**A travel agency**
> Use the oil-painting skill. The same bay painted at dawn, at noon and at night. The strokes change colour where they are, without a cut.

**A still**
> Use the oil-painting skill. One vertical oil painting of a storm at sea with a small red boat, in a dark frame, with very thick paint.

To correct a result, name the piece and the change: "thicker strokes in the sky", "the dog lighter", "without a frame", "the brush slower".

## If it does not look right

| You see | Do this |
|---|---|
| The hero is lost|Give it a lighter or a darker background, not an outline |
| A small thing disappears|Make it bigger than 12 units, or give it more contrast |
| You see too much canvas|Draw a big flat shape under everything |
| It looks like plastic|`gloss: 0.5` |
| Letters are hard to read|Bigger, with more space between them, over a quiet background |
| Too much trembling|`poses: 6` in `run` |
