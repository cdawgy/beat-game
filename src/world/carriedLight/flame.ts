import { stepsPerBar } from '../rhythm'
import type { TwistMoment } from '../twists/twist'
import { isDueOnBarLine, isInPyreLight } from './light'
import type { CarriedLightState } from './state'
import { isBesideGreatPyre } from './tendPyres'

const barsOfFlame = 24
const barsToRefill = 2
const gainPerKill = 0.004
const mostRegainedPerBar = 0.02
const hitCost = 0.1
const biteDamage = 4

export const feedFlame = (state: CarriedLightState) => {
  const gain = Math.min(gainPerKill, mostRegainedPerBar - state.regained)
  if (gain <= 0 || state.flame <= 0) return
  state.regained += gain
  state.flame = Math.min(1, state.flame + gain)
}

export const shakeFlame = (state: CarriedLightState) => {
  state.flame = Math.max(0, state.flame - hitCost)
}

const callBite = ({ events }: TwistMoment, voice: 'crusherCall' | 'crusherAnswer', bar: number) => {
  events.cues.push({ voice, bar, step: Math.round(bar * stepsPerBar) % stepsPerBar })
}

const biteInTheDark = (moment: TwistMoment, state: CarriedLightState) => {
  const { from, to } = moment
  if (state.flame > 0) return void (state.biteAtBar = null)
  if (state.biteAtBar === null) {
    state.biteAtBar = Math.ceil(to) + 1
    callBite(moment, 'crusherCall', state.biteAtBar - 1)
    callBite(moment, 'crusherAnswer', state.biteAtBar)
    moment.events.twist.push({ kind: 'flameOut' })
    return
  }
  if (!isDueOnBarLine(state.biteAtBar, from, to)) return
  state.bite = biteDamage
  state.biteAtBar = Math.floor(to) + 1
  callBite(moment, 'crusherAnswer', state.biteAtBar)
}

export const burnFlame = (moment: TwistMoment, state: CarriedLightState) => {
  const { battle, player, from, to } = moment
  state.bite = 0
  if (Math.floor(to) > Math.floor(from)) state.regained = 0
  if (battle.stage === 'bossDefeated') return void (state.biteAtBar = null)
  const burnt = isBesideGreatPyre(state, player.position) ? 0 : (to - from) / barsOfFlame
  const change = isInPyreLight(battle, state, player.position) ? (to - from) / barsToRefill : -burnt
  state.flame = Math.min(1, Math.max(0, state.flame + change))
  biteInTheDark(moment, state)
}
