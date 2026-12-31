import { isInside } from '../../strikes'
import { line as beam, turned } from '../../strikeShapes'
import { currentRealm } from '../../progress'
import { callHazard } from '../hazards'
import type { ClockBeat } from '../phraseClock'
import type { TwistMoment } from '../twist'
import { restAfterTurning, turnToStone } from './line'
import { rulesOfRealm } from './realmRules'
import type { Dancer, RingDanceState } from './state'

const stare = { length: 60, width: 4 }
const wholeLineSize = 10

export const markDancers = ({ battle }: TwistMoment, { line, marked }: RingDanceState) => {
  for (const attack of battle.strikes) {
    if (attack.hasLanded || marked.has(attack)) continue
    marked.set(attack, new Set(line.filter((dancer) => isInside(attack, dancer.position))))
  }
}

export const cutByAttacks = ({ battle, to, events }: TwistMoment, state: RingDanceState) => {
  const { cutsOne } = rulesOfRealm(currentRealm(battle))
  for (const attack of battle.strikes) {
    if (!state.line.length) return
    if (attack.hasLanded || attack.hitBar > to || (attack.source && attack.source.health <= 0)) continue
    const marked = state.marked.get(attack)
    if (!marked?.size) continue
    const isCaught = (dancer: Dancer) => marked.has(dancer) && state.now - dancer.wokeAt >= restAfterTurning && isInside(attack, dancer.position)
    const front = state.line.findIndex(isCaught)
    if (front < 0) continue
    const fallen = state.line.slice(front).filter((dancer) => !cutsOne || isCaught(dancer))
    if (front === 0 && fallen.length === state.line.length && fallen.length >= wholeLineSize) {
      state.wholeLineLostAt = { at: state.now, position: { ...fallen[0].position }, size: fallen.length }
    }
    turnToStone(state, new Set(fallen), events)
  }
}

export const callStare = ({ battle, player, events }: TwistMoment, state: RingDanceState, { at, bar, beat }: ClockBeat) => {
  const { stareEveryBars } = rulesOfRealm(currentRealm(battle))
  if (!stareEveryBars || battle.stage !== 'travelling' || battle.quest.isComplete) return
  if (beat !== 4 || bar % stareEveryBars !== 5 || !state.line.length) return
  const heading = turned(Math.random() * Math.PI * 2)
  const from = { x: player.position.x - heading.x * (stare.length / 2), z: player.position.z - heading.z * (stare.length / 2) }
  const callBar = at + 0.25
  state.stareAt = state.now + 1.25
  callHazard(battle, [beam('beam', from, heading, stare.length, stare.width)], callBar, 0)
  events.cues.push({ voice: 'silence', bar: callBar, step: 0 })
}
