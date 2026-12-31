import type { EnemySound } from '../../music/genres/enemyVoice'
import { stepsPerBar } from '../rhythm'
import type { Battle, BattleEvents } from '../state'
import type { Shape } from '../strikeShapes'

export type HazardWarning = { sound: EnemySound; events: BattleEvents }

export const callHazard = (battle: Battle, shapes: Shape[], callBar: number, damage: number, warning?: HazardWarning) => {
  shapes.forEach((shape) => battle.strikes.push({ ...shape, damage, kind: null, source: null, callBar, hitBar: callBar + 1, hasLanded: false }))
  if (!warning || !shapes.length) return
  const { sound, events } = warning
  const step = Math.round(callBar * stepsPerBar) % stepsPerBar
  events.cues.push({ voice: `${sound}Call`, bar: callBar, step }, { voice: `${sound}Answer`, bar: callBar + 1, step })
}
