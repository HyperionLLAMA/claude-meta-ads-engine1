#!/usr/bin/env bash
# usage: tests/run-triggers.sh <label>  -> results-<label>.tsv
set -euo pipefail

if [ $# -lt 1 ]; then
  echo "usage: $0 <label>" >&2
  exit 2
fi

lab=$1
out=results-$lab.tsv
: > "$out"

total=0
pass=0

while IFS=$'\t' read -r want prompt; do
  [ -z "${want:-}" ] && continue
  got=$(timeout 150 claude -p "$prompt" --max-turns 1 --output-format stream-json --verbose 2>/dev/null \
    | python3 -I -c 'import sys,json
for l in sys.stdin:
  try: d=json.loads(l)
  except: continue
  if d.get("type")=="assistant":
    for c in d["message"].get("content",[]):
      if c.get("type")=="tool_use" and c.get("name")=="Skill":
        skill = c["input"].get("skill","")
        if ":" in skill:
          skill = skill.split(":", 1)[1]
        print(skill); sys.exit()
print("-")')
  total=$((total + 1))
  if [ "$want" = "$got" ]; then
    pass=$((pass + 1))
  fi
  printf '%s\t%s\n' "$want" "$got" >> "$out"
done < "$(dirname "$0")/trigger-cases.tsv"

echo "Passed: $pass/$total (saved to $out)"
if [ "$pass" -ne "$total" ]; then
  exit 1
fi
