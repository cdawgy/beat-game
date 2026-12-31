import { BufferAttribute, BufferGeometry, DoubleSide, MeshBasicMaterial } from 'three'
import type { Point } from '../../../world/maths'
import type { NorthernGaleState } from '../../../world/twists/northernGale/state'
import { createInstances, yawTowards } from '../../effects/instances'
import { drift, ink, snow, turning } from './colours'
import { place } from './placing'

const flakes = 96
const calmShare = 0.4
const across = 76
const deep = 60
const windSpeed = 26
const fallSpeed = 17
const secondsHanging = 2.5

const streakGeometry = () => {
  const corners = [-0.05, 0, -1, 0.05, 0, -1, 0.09, 0, 0.35, -0.09, 0, -1, 0.09, 0, 0.35, -0.09, 0, 0.35, -0.34, 0, 0.3, 0.34, 0, 0.3, 0, 0, 1]
  const geometry = new BufferGeometry().setAttribute('position', new BufferAttribute(new Float32Array(corners), 3))
  geometry.setIndex([0, 2, 1, 3, 5, 4, 6, 8, 7])
  return geometry
}

const wrap = (value: number, middle: number, span: number) => middle + ((((value - middle + span / 2) % span) + span) % span) - span / 2

export const createSnowfall = () => {
  const streaks = createInstances(streakGeometry(), new MeshBasicMaterial({ side: DoubleSide }), flakes * 2)
  const xs = Float32Array.from({ length: flakes }, () => Math.random() * across)
  const zs = Float32Array.from({ length: flakes }, () => Math.random() * deep)
  const lifts = Float32Array.from({ length: flakes }, () => Math.random())
  let thawFor = -1

  return {
    mesh: streaks.mesh,
    thaw() {
      thawFor = 0
    },
    update(state: NorthernGaleState, player: Point, seconds: number, isCalm: boolean) {
      const phase = state.clock.phase?.name
      const warned = phase === 'build' ? state.clock.progress : 0
      const share = thawFor >= 0 ? 1 : state.strength > 0 ? Math.max(0.35, state.strength) : warned * 0.6
      const count = Math.round(flakes * share * (isCalm ? calmShare : 1))
      const heading = state.isTurning && phase !== 'calm' ? state.nextHeading : state.heading
      const speed = (state.strength > 0 ? windSpeed * state.strength : windSpeed * 0.2 * warned) * (isCalm ? 0.5 : 1)
      const yaw = yawTowards(heading)
      const colour = state.isTurning ? turning : drift
      if (thawFor >= 0) thawFor += seconds
      const isRain = thawFor > secondsHanging
      streaks.begin()
      for (let flake = 0; flake < count; flake++) {
        const own = 0.75 + lifts[flake] * 0.5
        if (thawFor < 0) {
          xs[flake] += heading.x * speed * own * seconds
          zs[flake] += heading.z * speed * own * seconds
        }
        const x = (xs[flake] = wrap(xs[flake], player.x, across))
        const z = (zs[flake] = wrap(zs[flake], player.z, deep))
        const height = 0.5 + lifts[flake] * 2.4
        if (thawFor < 0) {
          const length = (0.35 + state.strength * 0.75) * own
          streaks.add(place(x, height - 0.2, z, yaw, 0.75, 1, length * 1.12, ink))
          streaks.add(place(x, height, z, yaw, 0.42, 1, length, colour))
        } else if (!isRain) streaks.add(place(x, height, z, 0, 1.2, 1, 0.16, snow))
        else {
          const fallen = (((height - (thawFor - secondsHanging) * fallSpeed * own) % 7) + 7) % 7
          streaks.add(place(x, fallen, z, 0, 0.3, 1, 2.2, snow, -Math.PI / 2))
        }
      }
      streaks.commit()
    },
  }
}
