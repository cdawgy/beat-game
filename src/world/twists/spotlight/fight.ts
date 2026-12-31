import { livingBosses } from '../../creatures'
import type { TwistMoment } from '../twist'
import { arenaPlace } from './marks'
import { rulesOfBoss } from './rules'
import type { SpotlightState } from './state'

const darkBars = 2
const quartersOfHealth = 4

export const enterFight = ({ battle }: TwistMoment, state: SpotlightState) => {
  const place = arenaPlace(battle, livingBosses(battle)[0]?.position)
  Object.assign(state, { isFighting: true, place, from: place, next: null, movedAt: -1000, quarters: 0, darkFrom: 0, darkUntil: 0, encoreUntil: 0, searchUntil: 0 })
}

export const dimAtQuarters = ({ battle, events }: TwistMoment, state: SpotlightState) => {
  const boss = livingBosses(battle)[0]
  if (!boss || !rulesOfBoss(battle).goesDark) return
  const lost = Math.floor((1 - boss.health / boss.fullHealth) * quartersOfHealth)
  if (lost <= state.quarters || lost >= quartersOfHealth) return
  state.quarters = lost
  state.darkFrom = Math.floor(state.clock.time) + 2
  state.darkUntil = state.darkFrom + darkBars
  events.twist.push({ kind: 'gutter' })
}
