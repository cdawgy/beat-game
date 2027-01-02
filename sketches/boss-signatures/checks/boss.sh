#!/bin/bash
# boss.sh <level> <realm>: every scripted check of one boss, next to the same fight on main (kept in ~/.cache/beat-game-base).
cd "$(dirname "$0")/../../.." || exit 1
level=$1 realm=$2 here=sketches/boss-signatures/checks out=$(mktemp -d)
run() { name=$1; shift; "$here/slot.sh" timeout 100 node "$here/run.mjs" . "$@" > "$out/$name" 2>&1; }
run pauses pauses.ts $level $realm &
run lanes lanes.ts $level $realm &
run turns turns.ts $level $realm &
run dodging fights.ts $level $realm 12 0.35 &
run circling fights.ts $level $realm 12 -1 &
run mortal mortal.ts $level $realm &
wait
for name in pauses lanes turns; do echo "== $name"; cut -c1-300 "$out/$name" | head -12; done
base=~/.cache/beat-game-base/results/$level-$realm
for name in dodging circling mortal; do echo "== $name: main, then now"; cut -c1-420 "$base-$name"; cut -c1-420 "$out/$name" | head -8; done
rm -r "$out"
