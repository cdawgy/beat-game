import { heroOf } from './heroes'
import { beatAfter } from './powers'
import { currentRealm, realmProgress } from './progress'
import type { Battle } from './state'

export const healthShareAfterRising = 0.5
const secondsSafe = 3
const beatsPerBar = 4
const secondsPerMinute = 60

const beatsPerMinute = (battle: Battle) => {
  const { start, end, boss } = currentRealm(battle).set.tempo
  return battle.stage === 'travelling' ? start + (end - start) * realmProgress(battle) : boss
}

export const callRising = (battle: Battle) => {
  const secondsPerBeat = secondsPerMinute / beatsPerMinute(battle)
  const risesAtBar = beatAfter(battle.previousBar)
  const beatsSafe = (risesAtBar - battle.previousBar) * beatsPerBar + Math.round(secondsSafe / secondsPerBeat)
  battle.outcome = 'undecided'
  battle.health = battle.fullHealth * healthShareAfterRising
  battle.hoverLeft = heroOf(battle).hoverSeconds ?? 0
  battle.risesAtBar = risesAtBar
  battle.powersLeft.aegis = Math.max(battle.powersLeft.aegis, beatsSafe * secondsPerBeat)
}
