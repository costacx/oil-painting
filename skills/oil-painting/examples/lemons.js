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
