# Setup notes for this project

Installed from https://github.com/mromidev/claude-animated-shorts (MIT, see LICENSE).

Where things live in this project:
- `src/videos/bridge/`: the template short (`BridgeShort` composition, registered in `src/Root.tsx`)
- `scripts/`: stills, side-by-side sheets, sandbox merge and QA helpers
- `audio/`: the synthesized SFX, music and mix scripts

Not included here:
- The reference frames and contact sheets (`references/frames`, `references/sheets`). This repo is public and the skill
  says never to publish them. To use them, clone the upstream repo and copy `references/frames` and
  `references/sheets` into this folder locally, without committing them.
- The Kenney CC0 models. Download Kenney's **Nature Kit** and **Fantasy Town Kit** from kenney.nl and put these GLB files in
  `public/bridge/kenney/`: tree_oak, tree_default, tree_detailed, tree_fat, tree_cone, tree-high-round, tree,
  plant_bushLarge, plant_bushDetailed, plant_bush, hedge, flower_redA, flower_yellowA, flower_purpleA, grass_large,
  grass, lily_large, lantern, cart, stall-red, stall-green, stall-bench, banner-red, banner-green, windmill, canoe.
  The scene renders without them, but with no trees, bushes, stalls or other props.

Changes from upstream:
- `postprocessing` 6.39.6 instead of 6.37, which does not support three 0.187.
- `Bridge.tsx` holds the first frame until the `@react-three/postprocessing` composer has its passes, then draws it again.
  Without this, @react-three/postprocessing 3.x and @remotion/three 4.0.5xx render every first frame blank.
- `scripts/bridge-stills.mjs` reads the browser path from `CHROME_PATH` instead of a hard-coded Windows Chrome path.
- `cast.ts`: removed two unused imports so `npm run lint` passes.

Test stills (Linux, cloud container):
`CHROME_PATH=/opt/pw-browsers/chromium node scripts/bridge-stills.mjs out/bridge/x_ 100,400 0.5`
On Windows/macOS, set `CHROME_PATH` to your Chrome or leave it unset to use Remotion's own browser.
Python audio scripts need `pip install numpy scipy pillow`; ffmpeg is needed for muxing.
