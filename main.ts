// Palm Circuit GP — hand-in program (Node 22, standard library only).
// Copies game/ and screenshots/ from beside this file into the output
// directory (/output in the grader, MAKEFUN_OUTPUT_DIR locally) and writes
// dossier.json with the vendored make.fun library, so the judge reads the
// screenshots and source outline of exactly the files shipped here.

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, type DossierCaps } from './vendor/makefun-game.ts';

const repoDir = fileURLToPath(new URL('.', import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The competition's caps: dossier text budget, screenshot count/size,
// and the game/ tree limits the gate enforces.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

function copyTree(name: string): void {
  const from = join(repoDir, name);
  const to = join(outDir, name);
  mkdirSync(to, { recursive: true });
  if (existsSync(from)) cpSync(from, to, { recursive: true });
}

mkdirSync(outDir, { recursive: true });
copyTree('game');
copyTree('screenshots');
// buildDossier refuses an entry that breaks a cap; let that error surface
// with a clear prefix instead of a bare stack, and exit non-zero.
try {
  writeFileSync(join(outDir, 'dossier.json'), buildDossier(outDir, caps));
} catch (err) {
  console.error('Palm Circuit GP: dossier refused: ' + (err instanceof Error ? err.message : String(err)));
  process.exitCode = 1;
}
if (process.exitCode !== 1)
  console.log('Palm Circuit GP: game/, screenshots/ and dossier.json written to ' + outDir);
