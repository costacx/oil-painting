# Oil Painting

**An oil painting animation skill for AI agents.** You draw flat shapes, and thousands of knife and brush strokes paint them again, with height, streaks and light, on a canvas with its frame. The strokes follow the edges of what they paint. A big brush can do the work in front of you. All in code: no image generator, no filters over footage.

<p align="center"><a href="https://skillshubmcp.com/en/skill/videos/"><img src="https://raw.githubusercontent.com/costacx/claymation/main/media/skillshub-videos-en.jpg" width="800" alt="SkillsHub MCP: Claude skills for making videos. Styles, skills and tools to create, animate and edit"></a></p>

<p align="center"><b>Looking for many more styles?</b> Visit <a href="https://skillshubmcp.com/en/skill/videos/">SkillsHub MCP</a>: visual styles, skills and tools to create, animate and edit videos with Claude, each one with its own page.</p>

<p align="center"><img src="media/demo.webp" width="300" alt="A brush paints a field and a robot on a canvas in a gold frame. It paints a storm over the robot, and the robot takes the brush and paints a sun"></p>

<p align="center"><a href="media/demo.mp4">Watch the full video with sound</a></p>

<p align="center"><img src="media/storyboard.jpg" width="800" alt="Ten frames of the example video"></p>

The storyboard reads from left to right, top row first. A big brush paints the sky, the hills and the field on an empty canvas, and then a robot in the middle. The robot wakes up and likes it. In the second row the brush paints a storm over it, so the robot takes the brush and paints a sun. The light turns gold, the flowers open, and one long stroke brings the signature.

## Install

```bash
npx skills add costacx/oil-painting
```

Or copy `skills/oil-painting/` into your agent's skills folder. In the Claude app, zip that folder and upload it as a skill.

## Ask for it

> Use the oil-painting skill. Vertical 10-second oil painting video: a brush paints a vineyard at sunset, then a bottle and two glasses on a table, and the wine goes up in the glasses. End with our name in thick paint. No prices.

> Use the oil-painting skill. Paint my dog as an oil painting, sitting on a green armchair with a gold frame. I will describe it. It turns its head, and its tail moves.

More prompts, and a step-by-step guide, in the [mini manual](skills/oil-painting/MANUAL.md).

## What it does

- **Thick paint with height:** streaks, edges and light, as if you could touch it.
- **Four sizes of stroke,** from the knife to the thin brush, each one where it is needed.
- **Strokes that follow the shapes** by themselves.
- **A canvas** that is seen where there is no paint.
- **A big brush** that paints in front of you, along the way that you choose.
- **Frames:** gold, dark, white, or none.
- **Everything can move:** draw it in another place, and it is painted there.
- **MP4 export** in any size, with wet strokes, glass and strings.

## Frames

| | | |
|---|---|---|
| ![The brush paints a storm over the robot](media/frame-1.jpg) | ![The robot has painted a sun, and the flowers open](media/frame-2.jpg) | ![The signature in thick paint](media/frame-3.jpg) |

## A second example

![Five frames of an oil painting of a bowl of lemons](media/example-2.jpg)

A still life in five steps: background, table, bowl, lemons, and one that arrives late. The scene is in [`examples/lemons.js`](skills/oil-painting/examples/lemons.js), and the manual explains it.

## Try it without an agent

You need Python, Chrome and ffmpeg.

```bash
pip install -r skills/oil-painting/scripts/requirements.txt
python3 skills/oil-painting/scripts/capture.py skills/oil-painting/assets sheet   # contact sheet
python3 skills/oil-painting/scripts/capture.py skills/oil-painting/assets video   # 1080x1920 MP4
```

To play it live, without sound, run `python3 -m http.server -d skills/oil-painting/assets` and open `http://localhost:8000`.

## More animation skills

| Skill | Look |
|---|---|
| [claymation](https://github.com/costacx/claymation) | plasticine sculpted by hand, fingerprints included |
| [cubism](https://github.com/costacx/cubism) | front and profile at once, in bold colour planes |
| [linocut](https://github.com/costacx/linocut) | white cuts carved into black ink |
| [pixel-art](https://github.com/costacx/pixel-art) | a true 180x320 grid, dithering and sprites |
| [needle-felting](https://github.com/costacx/needle-felting) | soft wool, fuzzy edges and felt leaves |
| [cardboard](https://github.com/costacx/cardboard) | boxes, tape and corrugated edges in 3D |
| [wooden-puppets](https://github.com/costacx/wooden-puppets) | carved blocks, chipped paint and twisted cord |
| [embroidery](https://github.com/costacx/embroidery) | satin stitch, frayed patches and a needle that sews |
| [cutout](https://github.com/costacx/cutout) | magazine cuttings, halftone dots and ransom-note letters |
| [origami](https://github.com/costacx/origami) | sheets that really fold, cranes and pleated forests |
| [surrealism](https://github.com/costacx/surrealism) | melting shapes, impossible objects and old varnish |
| [post-impressionism](https://github.com/costacx/post-impressionism) | thick strokes that follow a current, painted live |
| [pop-art](https://github.com/costacx/pop-art) | thick ink, dot screens and a big "POW!" |
| [bauhaus](https://github.com/costacx/bauhaus) | circles, squares and triangles that build a poster |
| [ukiyo-e](https://github.com/costacx/ukiyo-e) | a Japanese print, made colour by colour, that comes alive |
| [rubber-hose](https://github.com/costacx/rubber-hose) | a 1930s cartoon, with its worn film and its own band |
| [watercolor](https://github.com/costacx/watercolor) | a storybook page that takes colour where drops fall |
| [charcoal](https://github.com/costacx/charcoal) | a raw drawing that remembers every former pose |
| [shadow-puppetry](https://github.com/costacx/shadow-puppetry) | leather lace, a trembling flame and soft shadows |
| [german-expressionism](https://github.com/costacx/german-expressionism) | crooked painted streets and a shadow with its own will |
| [sand-animation](https://github.com/costacx/sand-animation) | sand on a lit glass, drawn and swept by a hand |
| [miniature-diorama](https://github.com/costacx/miniature-diorama) | a tiny painted town on a table, under a macro lens |
| [stained-glass](https://github.com/costacx/stained-glass) | coloured glass, lead and a sun that rises behind |
| [mosaic](https://github.com/costacx/mosaic) | small stones that fly in and make a picture |
| [chalkboard](https://github.com/costacx/chalkboard) | chalk, dust and a duster that never cleans well |
| [flipbook](https://github.com/costacx/flipbook) | pencil drawings on paper that a thumb makes run |
| [low-poly](https://github.com/costacx/low-poly) | a faceted world of flat triangles and clean light |
| [kinetic-typography](https://github.com/costacx/kinetic-typography) | words that act what they say |
| [ink-wash](https://github.com/costacx/ink-wash) | black ink that spreads on wet rice paper |
| [psychedelic](https://github.com/costacx/psychedelic) | melting posters, liquid letters and colours that vibrate |
| [blacklight](https://github.com/costacx/blacklight) | fluorescent paint that only glows in the dark |
| [steampunk-puppetry](https://github.com/costacx/steampunk-puppetry) | brass, gears, steam and strings |
| [pointillism](https://github.com/costacx/pointillism) | thousands of dots that mix in your eye |
| [art-nouveau](https://github.com/costacx/art-nouveau) | whiplash lines, flowers and golden halos |
| [paper-quilling](https://github.com/costacx/paper-quilling) | rolled strips of paper standing on their edge |
| [voxel-art](https://github.com/costacx/voxel-art) | a world of little cubes, built block by block |

They install the same way: `npx skills add costacx/<name>`.

## Credits

Made by Ricardo Xalma, [CostaCX](https://costacx.com).

MIT licensed. See [NOTICE](NOTICE.md) for the font and the CostaCX brand.

## ¿Hablas español?

<p align="center"><a href="https://skillshubmcp.com/skill/videos/"><img src="https://raw.githubusercontent.com/costacx/claymation/main/media/skillshub-videos-es.jpg" width="800" alt="SkillsHub MCP: skills de Claude para hacer vídeos. Estilos, skills y herramientas para crear, animar y editar"></a></p>

<p align="center"><b>¿Buscas muchos más estilos?</b> Entra en <a href="https://skillshubmcp.com/skill/videos/">SkillsHub MCP</a>: estilos visuales, skills y herramientas para crear, animar y editar vídeos con Claude, cada uno con su ficha.</p>
