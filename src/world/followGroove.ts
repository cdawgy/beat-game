import type { Groove } from './grooves'
import { currentRealm } from './progress'
import { writeRhythms } from './rhythm'
import type { Battle } from './state'

export const followGroove = (battle: Battle, groove: Groove) => {
  if (battle.groove === groove) return
  battle.groove = groove
  battle.rhythms = writeRhythms(currentRealm(battle), groove)
}
