<p align="center"><img src="assets/ghost-studio-intro.webp" alt="A chrome ghost runs a design studio. You type /ghost and describe an app. It has 5,627 real designs to study before it draws, works in Figma, writes the code, measures every detail and waits for your go. Molletta, a laundry app, was built this way in one night." width="100%"></p>

# Ghost Studio

[![Security: A — Skills Directory](https://www.skillsdirectory.com/api/skills/effe-exe-ghost/badge)](https://www.skillsdirectory.com/skills/effe-exe-ghost)

A Claude Code skill that runs a whole design studio for you: research, art direction, a
Figma file, a coded prototype, polish, QA and a graded, ship-ready repo. You direct.
The studio works unseen, and the design ships under your name.

**Free for Claude Code.** [Install it](#install), type `/ghost` and describe your app.

It studies before it draws. Every phase pulls real, credited references from
[ui-catalogue](https://github.com/effe-exe/ui-catalogue): 5,627 designs and 192 apps with
66,846 captioned screens. Full competitor flows, mood boards and motion references come
from there, not from whatever the model remembers.

## An example

[Molletta](examples/molletta) tells you when to hang the laundry out and when to take it in
before it rains. It was researched, drawn in Figma and built with this skill in one night.

<a href="examples/molletta"><img src="examples/molletta/screens.png" alt="Six screens of Molletta: when to hang the laundry, choosing the clothes, drying times, a hoodie that will not dry in time, everything dry, everything in before the rain." width="100%"></a>

## Ghost Scroll: a site whose scroll plays a film

<a href="skills/ghost-scroll"><img src="assets/ghost-scroll.svg" alt="Ghost Scroll. You scroll. The film moves." width="100%"></a>

A second skill, made to work with [Higgsfield](https://higgsfield.ai). You approve a story of six
or seven drawings, Kling animates the way from one to the next, and the page plays the film under
the visitor's thumb, forward and back. It includes the prompts, a small `<scroll-film>` component
with no dependencies, and the check to run before a site goes public.

```bash
cp -r ghost-studio/skills/ghost-scroll ~/.claude/skills/
```

Then type `/ghost-scroll`. The pictures and clips use your own Higgsfield credits, and the skill
tells you the total before it spends any.

*Formerly app-studio. Old links redirect here, and `/app-studio` still triggers it.*

## The run

| Phase | You get |
|---|---|
| 0 Kickoff | The brief restated, open questions asked once, an approved plan |
| 1 Research and direction | Real competitor flows from the catalogue, a teardown with copy / improve / diverge verdicts on specific screens, a mood board you curate, an art direction with exact tokens, a UX spec with real content and maths that adds up |
| 2 Figma | Cover, an exploration board with credits, an atomic design system with every component state, a wireflow of ten frames or fewer, hi-fi screens |
| 3 Build | A React prototype built on that design system, with native browser patterns checked against [Modern Web Guidance](https://github.com/GoogleChrome/modern-web-guidance), deployed |
| 4 Polish | Motion from real references, an [unslop](https://github.com/heydamir/unslop) check against your mood board, a UI/UX audit by measurement, QA, regression QA, Figma synced to what shipped |
| 5 Ship | An originality check, a cold evaluator grade against the brief, fixes, a second grade, a public repo with a demo script and credits |

Every phase ends at a gate: the studio shows you what it made and waits for your go.
The crew is a team of agents (research, art direction, UX, developers who each own their
own files, motion, QA and an evaluator) with Claude as the project manager in the main
conversation.

## Install

```bash
git clone https://github.com/effe-exe/ghost-studio
mkdir -p ~/.claude/skills && cp -r ghost-studio/skills/ghost ~/.claude/skills/
```

Then type `/ghost` and describe what you want to build, or share a brief.

The reference finder works out of the box by streaming the catalogue's indexes from
GitHub. For heavy use, clone [ui-catalogue](https://github.com/effe-exe/ui-catalogue)
(the slim clone in its README skips the videos) and point the skill at it:

```bash
export UI_CATALOGUE=~/ui-catalogue
```

The catalogue also ships its own copy of the skill, so opening that repo in Claude Code
gives you `/ghost` with everything local.

## The reference finder

Usable on its own, outside the pipeline:

```bash
F=~/.claude/skills/ghost/scripts/find-refs.mjs
node $F screens checkout --app airbnb --limit 20 --copy refs/airbnb   # a real flow
node $F screens paywall --limit 30                                    # how the market solves a job
node $F designs --tag Fintech --tag "Dark mode" --section Sites       # a mood board
node $F designs --section Motion --tag "Micro interaction" sheet      # motion references
```

`--copy` saves the images with a `CREDITS.md` naming every creator and linking the
original post.

## Works best with

- The Figma MCP server, for Phase 2
- [unslop](https://github.com/heydamir/unslop) by Damir Sokolovsky, installed as its own
  skill, for the Phase 4 check
- The Netlify MCP server or CLI, and the GitHub CLI, for deployment
- Node 22 or later. The helper scripts run on 18, but Modern Web Guidance, which the studio
  calls with `npx` in Phases 3 and 4, needs 22

Without Figma it still runs research, build, polish and QA.

## What's inside

```
skills/ghost/
  SKILL.md                  the pipeline, the crew, studio defaults and gates
  references/
    00-catalogue.md         what to pull from ui-catalogue in each phase, and how
    01-research.md          one guide per phase, 01 to 05
    ...
    05-ship.md
    web-guidance.md         when and how to use Modern Web Guidance
    landing-content.md      what a landing page has to say, and in what order
    landing-techniques.md   how image-led landing pages get their feel, with recipes
    originality-check.md    proof that references informed the work and weren't copied
    3d.md                   opened only when a project needs it, like the eight below:
    scroll-stories.md         scrolling that tells a story
    page-types.md             pricing, booking, product proof, AI at work
    brand-images.md           generated pictures, illustration sets, logo exploration
    native-app.md             iOS and Android apps: a stand-in server, looking at every state, traps
    live-product.md           redesigning a product people already use, with many agents at once
    games.md                  feel, controls, testing and shipping a small game
    launch-film.md            a short film or a demo that plays itself
    quality-bar.md            "the best" turned into checks and an honest score
    outside-skills.md       specialist skills to borrow, and how to do it safely
    agent-briefs.md         prompt templates for every agent role
    lessons.md              every trap that cost time on a real project, with the fix
  components/               sixteen ready-made web components, with a demo page
  scripts/
    find-refs.mjs           search designs, app screens and apps; save with credits
    fetch-screenshots.mjs   App Store screenshots, for apps not in the catalogue
    motion-check.js         finds animations that run off screen or never stop
    deploy-copy.mjs         a clean project copy that Netlify will accept
```

`lessons.md` is worth reading on its own: a type check that checks nothing, a phone frame
20px narrower than the device, an invisible card that stole taps from the button under it,
and hardcoded data that broke the moment the product changed.

## Components

`skills/ghost/components/` holds sixteen pieces you can copy into any project, one file each and
no dependencies: a curved image tunnel, rising and rolling text, tinted cards, two-ink photo
prints, a drawing under the paint, light that moves over a picture, ink that draws itself, a burn
between two images, words that darken as you read, card edges that catch the light, sideways
scenes, self-playing steps, a sliding image wall, a soft page edge and a glowing footer.
`npx serve skills/ghost/components` opens the demo; the
[components README](skills/ghost/components/README.md) lists every tag.

## Studio defaults

No emoji in product UI. Nothing flashes. Components everywhere, each with all its states.
Real content and maths that adds up. Native device size. References inform, never get
copied, and are always credited. Commit messages describe code, and the README credits
the design to the person who directed it. Each default is explained in `SKILL.md`, and
any of them can be changed per project.

## Credits

Created by Federico Vietti ([@effe-exe](https://github.com/effe-exe)), written up with
Claude Code.

Phase 4 uses [unslop](https://github.com/heydamir/unslop) by Damir Sokolovsky
([@heydamir](https://x.com/heydamir)), CC BY 4.0. unslop is installed separately; none of
its files are included here.

Phases 3 and 4 use
[Modern Web Guidance](https://github.com/GoogleChrome/modern-web-guidance) by Google Chrome
and contributors, code under Apache 2.0 and guides under CC BY 4.0. It runs from npm; none
of its files are included here.

`landing-techniques.md` comes from studying the public pages of
[HorizonX](https://horizonx.so/). It is described in our own words with original code; none
of the site's code, text or images are included, and the project is not affiliated with it.

The motion check, the originality check, the guides opened on demand (3D, scroll stories, page
types, brand images, games, launch film, quality bar) and seven components (drawing under the
paint, moving light, ink, burn, scroll-read text, edge light, scroll scenes) were informed by [MengTo/Skills](https://github.com/MengTo/Skills) by Meng To, MIT. They are written
in our own words with our own code; none of its files are included. `outside-skills.md` lists
the ones worth borrowing.

References come from [ui-catalogue](https://github.com/effe-exe/ui-catalogue). Every
design there belongs to its creator and every app screen to the company that makes the
app; the finder keeps their credits with every file it saves.

## License

[CC BY 4.0](LICENSE). You can use, change and share it, commercially too, as long as you
credit it. [CITATION.cff](CITATION.cff) shows how.
