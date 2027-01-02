#!/bin/bash
# slot.sh <command...>: runs a command when one of three places is free, so that several people can check at once.
while true; do
  for place in 1 2 3; do
    exec 9> ~/.cache/beat-game-slot-$place
    if flock -n 9; then "$@"; exit $?; fi
  done
  sleep 0.5
done
