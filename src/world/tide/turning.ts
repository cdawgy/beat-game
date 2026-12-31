import { tickClock } from '../twists/phraseClock'
import type { TwistMoment } from '../twists/twist'
import { comingAt, isEbbStart, isRisingBar, isTurningBar, tideCycle, waterAt } from './clock'
import type { TideState } from './state'

const lastBeat = 4
const barsPerBeat = 0.25

const soundsOfBar = (barsIn: number) => [
  ...(isTurningBar(barsIn) ? ['tideBell'] : []),
  ...(barsIn > 0 && isRisingBar(barsIn) ? ['tideSurge'] : []),
  ...(barsIn > 0 && isEbbStart(barsIn) ? ['tideEbb'] : []),
]

export const turnTheTide = (tide: TideState, moment: TwistMoment) => {
  const { beats } = tickClock(tide.clock, tideCycle, moment)
  const isDrained = moment.battle.stage === 'bossDefeated'
  const barsIn = tide.clock.bar - 1
  tide.water = isDrained ? 0 : waterAt(barsIn)
  tide.coming = isDrained ? 0 : comingAt(barsIn)
  for (const { at, bar, beat } of beats) {
    if (beat !== lastBeat) continue
    for (const voice of soundsOfBar(bar % tideCycle.bars)) moment.events.cues.push({ voice, bar: at + barsPerBeat, step: 0 })
  }
}
