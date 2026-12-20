#!/usr/bin/env node
// Fastest CSV dedupe sprint — Node, standard library only.
//
// Contract: read CSV from /input/<id>.in, write the deduped CSV to
// /output/<id>.out. The header line is emitted once, unchanged. Exact
// duplicate data rows are removed, keeping the first occurrence in the
// original order. Comparison is whole-line (no field parsing, so quoted
// commas, spacing and case all count). A single trailing empty line is
// ignored, and every output line ends with "\n".
//
// Usage:
//   node main.mjs              # every /input/*.in  ->  /output/*.out
//   node main.mjs in.csv out.csv
//
// Speed notes: one readFile per input, one split, one Set lookup per row,
// one join, one writeFile. No per-line async, no regex, no CSV parser —
// whole-line equality is exactly what a Set of strings gives us, and V8
// hashes each line once. Memory is O(unique rows), which is the minimum
// for exact first-occurrence dedupe.

import { readFileSync, writeFileSync, readdirSync, mkdirSync, realpathSync } from 'node:fs';
import { join, basename } from 'node:path';
import { pathToFileURL } from 'node:url';

/** Dedupe one CSV text and return the output text. */
export function dedupeCsv(text) {
  if (text === '') return '';
  const lines = text.split('\n');
  // A single trailing empty line (i.e. the file ends with "\n") is ignored.
  if (lines[lines.length - 1] === '') lines.pop();
  if (lines.length === 0) return '';

  const seen = new Set();
  const out = [lines[0]]; // header: once, unchanged, never deduped against
  for (let i = 1; i < lines.length; i++) {
    const line = lines[i];
    if (!seen.has(line)) {
      seen.add(line);
      out.push(line);
    }
  }
  return out.join('\n') + '\n'; // every output line ends with a newline
}

function processFile(inputPath, outputPath) {
  const text = readFileSync(inputPath, 'utf8');
  writeFileSync(outputPath, dedupeCsv(text));
}

function main(argv) {
  if (argv.length >= 2) {
    processFile(argv[0], argv[1]);
    return;
  }
  const inputDir = process.env.INPUT_DIR ?? '/input';
  const outputDir = process.env.OUTPUT_DIR ?? '/output';
  mkdirSync(outputDir, { recursive: true });
  for (const name of readdirSync(inputDir)) {
    if (!name.endsWith('.in')) continue;
    const id = basename(name, '.in');
    processFile(join(inputDir, name), join(outputDir, id + '.out'));
  }
}

// Run only when invoked directly, so tests can import dedupeCsv.
// pathToFileURL + realpath: a plain `file://${argv[1]}` comparison silently
// never runs when the script path contains spaces (URL-encoded in
// import.meta.url) or is reached through a symlink.
function invokedDirectly() {
  if (!process.argv[1]) return false;
  try {
    return import.meta.url === pathToFileURL(realpathSync(process.argv[1])).href;
  } catch {
    return false;
  }
}
if (invokedDirectly()) {
  main(process.argv.slice(2));
}
