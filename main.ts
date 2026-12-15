// The Alchemist's Greenhouse — hand-in program (Node 22, standard library only).
// Copies the static game/ and screenshots/ folders beside this file into the
// output directory (MAKEFUN_OUTPUT_DIR outside the grader, /output inside it)
// and writes dossier.json with the vendored make.fun library, exactly as the
// kit starter does. Output files are made world-readable (0644); a best-effort
// mirror of the output beside the working directory is wrapped in try/catch
// because the grader mounts the repository read-only.

import { chmodSync, cpSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, type DossierCaps } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

function makeReadable(dir: string): void {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) {
      chmodSync(path, 0o755);
      makeReadable(path);
    } else if (entry.isFile()) {
      chmodSync(path, 0o644);
    }
  }
}

function handIn(target: string): void {
  mkdirSync(target, { recursive: true });
  cpSync(join(here, 'game'), join(target, 'game'), { recursive: true });
  mkdirSync(join(target, 'screenshots'), { recursive: true });
  if (existsSync(join(here, 'screenshots'))) {
    cpSync(join(here, 'screenshots'), join(target, 'screenshots'), { recursive: true });
  }
  writeFileSync(join(target, 'dossier.json'), buildDossier(target, caps));
  makeReadable(target);
}

handIn(out);

// Mirror beside the working directory when that is somewhere else; the
// grader's read-only mount makes this fail there, which is fine.
try {
  const mirror = join(process.cwd(), 'output');
  if (statSync(mirror, { throwIfNoEntry: false })?.isDirectory() !== true || mirror !== out) {
    if (mirror !== out) handIn(mirror);
  }
} catch {
  // Read-only working directory: the primary output above is what counts.
}

console.log(`The Alchemist's Greenhouse handed in to ${out}`);
