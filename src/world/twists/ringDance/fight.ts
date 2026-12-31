import { livingBosses } from '../../creatures'
import type { TwistMoment } from '../twist'
import { turnToStone } from './line'
import { silencesTheLine } from './realmRules'
import { soundAhead } from './ring'
import { fillArena } from './statues'
import type { RingDanceState } from './state'

const barsOfWarning = 2

export const enterFight = ({ battle, player }: TwistMoment, state: RingDanceState) => {
  Object.assign(state, { isFighting: true, isSeeded: true, stareAt: null, closing: null })
  fillArena(battle, state, player.position)
}

export const tendSilence = (moment: TwistMoment, state: RingDanceState) => {
  const { battle, to, events } = moment
  const boss = livingBosses(battle)[0]
  if (!boss || !silencesTheLine[boss.kind]) return
  if (!state.hasSilenced && boss.health <= boss.fullHealth / 2) {
    state.hasSilenced = true
    state.silenceAt = state.now + barsOfWarning
    events.twist.push({ kind: 'silenceCalled', position: { ...boss.position } })
    soundAhead(moment, 'silence', Math.ceil(to * 4) / 4)
  }
  if (state.silenceAt === null || state.now < state.silenceAt) return
  state.silenceAt = null
  turnToStone(state, new Set(state.line), events)
}
