#!/usr/bin/env python3
"""CSV dedupe mirror of main.mjs: /input/*.in -> /output/*.out, or CLI in/out."""
import os, sys; from pathlib import Path
def dedupe_csv(text):
    lines = text.split("\n") if text else []
    if lines and lines[-1] == "": lines.pop()
    if not lines: return ""
    seen, out = set(), [lines[0]]
    for line in lines[1:]:
        n = len(seen); seen.add(line)
        if len(seen) > n: out.append(line)  # one lookup/row, as main.mjs
    return "\n".join(out) + "\n"
def process(src, dst):
    Path(dst).write_text(dedupe_csv(Path(src).read_text(encoding="utf-8")), encoding="utf-8")
def main(argv):
    if len(argv) >= 2: return process(argv[0], argv[1])
    in_dir, out_dir = Path(os.environ.get("INPUT_DIR", "/input")), Path(os.environ.get("OUTPUT_DIR", "/output"))
    out_dir.mkdir(parents=True, exist_ok=True)
    for p in in_dir.glob("*.in"): process(p, out_dir / (p.name[:-3] + ".out"))
if __name__ == "__main__": main(sys.argv[1:])
