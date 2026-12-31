import { BoxGeometry, MeshBasicMaterial } from 'three'
import type { Point } from '../../../world/maths'
import { boostRide, needOf } from '../../../world/twists/northernGale/ride'
import type { NorthernGaleState } from '../../../world/twists/northernGale/state'
import type { Frame } from '../../frame'
import { createInstances, yawTowards } from '../../effects/instances'
import { ink, open, ride, snow, still } from './colours'
import { place } from './placing'

const segments = 16
const dial = 1.9

export const createRider = () => {
  const bits = createInstances(new BoxGeometry(1, 1, 1), new MeshBasicMaterial(), segments * 4 + 16)

  const ring = (at: Point, radius: number, lit: number, litColour: typeof ride, height: number, turn: number) => {
    for (let index = 0; index < segments; index++) {
      const angle = (index / segments) * Math.PI * 2 + turn
      const x = at.x + Math.sin(angle) * radius
      const z = at.z + Math.cos(angle) * radius
      bits.add(place(x, height, z, angle, 0.6, 0.07, 0.34, ink))
      if (index < lit) bits.add(place(x, height + 0.08, z, angle, 0.46, 0.07, 0.2, litColour))
      else bits.add(place(x, height + 0.08, z, angle, 0.16, 0.07, 0.12, still))
    }
  }

  return {
    mesh: bits.mesh,
    update(state: NorthernGaleState, { battle, player: { position }, elapsed }: Frame, isCalm: boolean) {
      bits.begin()
      const isFight = state.isFighting && battle.stage === 'fightingBoss'
      const isGating = battle.stage === 'travelling' && !battle.quest.isComplete
      if (state.strength > 0 && (isFight || isGating)) {
        const need = isFight ? boostRide : needOf(battle.quest.stepsDone)
        const share = Math.min(1, state.ride / need)
        ring(position, dial, Math.floor(share * segments + 1e-6), share >= 1 ? open : ride, 0.22, 0)
      }
      if (state.isRiding) {
        const yaw = yawTowards(state.heading)
        const long = 0.8 + Math.min(1, state.ride / 30) * 2.4
        for (let side = -1; side <= 1; side++) {
          const back = 1.6 + long / 2 + (side ? 0.5 : 0)
          const x = position.x - state.heading.x * back + state.heading.z * side * 0.8
          const z = position.z - state.heading.z * back - state.heading.x * side * 0.8
          bits.add(place(x, 0.9 + Math.abs(side) * 0.4, z, yaw, 0.12, 0.08, long, snow))
        }
      }
      if (isFight && state.boostUntil > 0 && state.clock.time < state.boostUntil) {
        for (let blade = 0; blade < 6; blade++) {
          const angle = (blade / 6) * Math.PI * 2 + (isCalm ? 0 : elapsed * 4)
          bits.add(place(position.x + Math.sin(angle) * 1.2, 2.6, position.z + Math.cos(angle) * 1.2, angle + Math.PI / 2, 0.22, 0.22, 0.9, ride))
        }
      }
      if (state.inLee && state.strength > 0) ring(position, 1.1, segments, still, 0.12, Math.PI / segments)
      bits.commit()
    },
  }
}
