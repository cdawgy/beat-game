import { chill, enemiesInCircle, hold } from './combat'
import { isBoss } from './creatures'
import { heroOf } from './heroes'
import type { Point } from './maths'
import type { Battle, BattleEvents } from './state'

const frostShare = 0.85
const frostSeconds = 1.8

export const barsUntilComfort = (battle: Battle) => Math.max(0, battle.comfortReadyAtBar - battle.previousBar)

export const freezeAround = (battle: Battle, player: Point, events: BattleEvents) => {
  const { coldComfort } = heroOf(battle)
  if (!coldComfort || barsUntilComfort(battle) > 0) return
  const { reach, bars, restBars } = coldComfort
  const now = battle.previousBar
  battle.comfortReadyAtBar = now + restBars
  for (const enemy of enemiesInCircle(battle, player, reach)) {
    chill(enemy, frostShare, frostSeconds)
    if (isBoss(enemy)) continue
    hold(enemy, now + bars)
    enemy.dash = null
  }
  events.blasts.push({ weapon: 'frostOrb', isEvolved: false, position: { ...player }, radius: reach })
  const beat = Math.ceil(now * 4) / 4
  events.cues.push({ voice: 'coldComfort', bar: beat, step: Math.round(beat * 16) % 16 })
}
