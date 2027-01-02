import { isBoss } from '../creatures'
import { callHazard } from '../twists/hazards'
import type { TwistMoment } from '../twists/twist'
import type { EchoState } from './state'

const barsLater = 2
const damageShare = 0.5
const cueLeadBars = 0.05
const barsBetweenRepeats = 4
const mostShapes = 5

const isRepeated = (callBar: number) => Math.floor(callBar) % barsBetweenRepeats === 0

const thinned = <T>(shapes: T[]) => shapes.filter((_, index) => index % Math.ceil(shapes.length / mostShapes) === 0)

const hearBoss = (state: EchoState, { battle }: TwistMoment) => {
  const heardBefore = state.heardBossBar
  for (const { source, callBar, damage, shape, effect, centre, heading, length, width, hollow, spread, haven } of battle.strikes) {
    if (!source || !isBoss(source) || callBar <= heardBefore || !isRepeated(callBar)) continue
    let call = state.bossCalls.find((each) => each.callBar === callBar)
    if (!call) state.bossCalls.push((call = { callBar, damage: damage * damageShare, from: { ...source.position }, shapes: [] }))
    call.shapes.push({ shape, effect, centre: { ...centre }, heading: { ...heading }, length, width, hollow, spread, haven })
    state.heardBossBar = Math.max(state.heardBossBar, callBar)
  }
}

export const echoTheBoss = (state: EchoState, moment: TwistMoment) => {
  const { battle, to, events } = moment
  if (battle.stage !== 'fightingBoss') {
    state.bossCalls.length = 0
    return
  }
  hearBoss(state, moment)
  while (state.bossCalls.length && to + cueLeadBars >= state.bossCalls[0].callBar + barsLater) {
    const { shapes, callBar, damage } = state.bossCalls.shift()!
    callHazard(battle, thinned(shapes), callBar + barsLater, damage, { sound: 'boss', events })
  }
}
