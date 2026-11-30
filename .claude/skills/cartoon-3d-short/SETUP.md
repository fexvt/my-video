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

Kenney CC0 models (included): the 26 GLB files the template loads are in `public/bridge/kenney/`, taken from Kenney's
**Nature Kit** and **Fantasy Town Kit 2.0** (kenney.nl), with their license files. The Fantasy Town models read their
colours from `public/bridge/kenney/Textures/colormap.png`, so keep that file next to them. For more props, copy other
GLBs from those kits into the same folder and add their names to the `KENNEY` list in `world.ts`.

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
