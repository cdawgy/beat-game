import { enemies } from '../../enemies/enemyList'
import type { TwistMoment } from '../twists/twist'
import type { CoilsState } from './state'
import { turningAt } from './turning'

const soundLeadBars = 0.05

export const hissBeforeTheTurn = (state: CoilsState, { battle, from, to, events }: TwistMoment) => {
  if (battle.stage === 'bossDefeated') return
  const { turnBar } = turningAt(state, to + soundLeadBars)
  if (from + soundLeadBars >= turnBar || to + soundLeadBars < turnBar) return
  const { sound } = enemies.shooter.call
  events.cues.push({ voice: `${sound}Call`, bar: turnBar, step: 0 }, { voice: `${sound}Answer`, bar: turnBar + 1, step: 0 })
}
