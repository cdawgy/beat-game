import { isBoss } from '../../creatures'
import type { Point } from '../../maths'
import type { TwistMoment } from '../twist'
import type { NorthernGaleState } from './state'
import { angleBetween, windowAngle } from './wind'

const dashGain = 1.5
const breath = { width: 5, upwind: 21 }

export const bendCalls = ({ battle, player }: TwistMoment, state: NorthernGaleState) => {
  for (const strike of battle.strikes) {
    if (strike.hasLanded || !strike.source || strike.shape !== 'line' || state.retuned.has(strike)) continue
    state.retuned.add(strike)
    if (strike.source.kind === 'oldNorthWind' && strike.effect === 'beam' && strike.width === breath.width) {
      const down: Point = { ...(state.strength > 0 ? state.heading : state.nextHeading) }
      strike.heading = down
      const note = strike.source.attack?.notes.find(({ callBar }) => Math.abs(callBar + 1 - strike.hitBar) < 0.01)
      if (note) note.aim = Math.atan2(down.x, down.z)
      strike.centre = { x: player.position.x - down.x * breath.upwind, z: player.position.z - down.z * breath.upwind }
    } else if (strike.effect === 'dash' && !isBoss(strike.source) && state.strength > 0 && angleBetween(strike.heading, state.heading) < windowAngle) {
      strike.length *= dashGain
    }
  }
}
