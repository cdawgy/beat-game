import { currentRealm } from '../../progress'
import type { Battle } from '../../state'
import type { ClockPhase, Cycle } from '../phraseClock'
import { rulesOfRealm } from './realmRules'
import type { Lamp, LampHours } from './state'

export const dyingBars = 4
export const realmShowBar = 17
export const realmBurnBar = 21
export const fightHours: LampHours = { callBar: 7, burnBar: 9, outBar: 17 }

export type LampStage = 'shown' | 'called' | 'burning' | 'dying' | 'out'

export const stageOf = ({ callBar, burnBar, outBar }: Lamp, bar: number): LampStage => {
  if (bar < callBar) return 'shown'
  if (bar < burnBar) return 'called'
  if (bar < outBar) return 'burning'
  return bar < outBar + dyingBars ? 'dying' : 'out'
}

export const isLit = (lamp: Lamp, bar: number) => !lamp.isFull && stageOf(lamp, bar) === 'burning'
export const isAwaited = (lamp: Lamp, bar: number) => !lamp.isFull && !['dying', 'out'].includes(stageOf(lamp, bar))

const phase = (name: string, bar: number, kind: ClockPhase['kind']): ClockPhase => ({ name, bar, kind })

const fightCycle: Cycle = { bars: 16, phases: [phase('dark', 1, 'quiet'), phase('called', fightHours.callBar, 'build'), phase('burn', fightHours.burnBar, 'drop')] }

export const cycleOf = (battle: Battle): Cycle => {
  if (battle.stage === 'fightingBoss') return fightCycle
  const { burnBars, isEchoed } = rulesOfRealm(currentRealm(battle))
  const lit = isEchoed ? burnBars * 2 : burnBars
  return { bars: 32, phases: [phase('hunt', 1, 'quiet'), phase('show', realmShowBar, 'build'), phase('burn', realmBurnBar, 'drop'), phase('gutter', realmBurnBar + lit, 'quiet')] }
}
