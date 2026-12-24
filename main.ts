// SPDX-License-Identifier: MIT
// Ninth Tide Atlas (Node 22, standard library only).
// The game is this directory's game/ folder: one static index.html a
// desktop browser loads offline, no library and no network request.
// A complete open world: six biomes (saltmarsh, pinewood, sunflower
// steppe, red canyon, snowcap, lantern harbor) joined by a stone
// route past nine named landmarks, crossed on foot as Wren the
// bell-runner or by sail-cart with sail gusts. Ring nine tide-bells
// in route order, gather 24 atlas shards, talk to nine keepers, read
// the minimap or the full atlas (M), follow the objective arrow, and
// light the harbor beacon under a living day-night sky with weather,
// wildlife, fireflies and synthesized bell tones.
// This program copies game/ and screenshots/ from beside this file to
// /output and writes /output/dossier.json with the vendored make.fun
// library. Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, type DossierCaps } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(out, { recursive: true });
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'),
         { recursive: true });
}

const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};
writeFileSync(join(out, 'dossier.json'), buildDossier(out, caps));
console.log('Ninth Tide Atlas handed in: game/, screenshots/ and dossier.json ->', out);
