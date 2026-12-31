import { Vector3 } from 'three'
import { livingBosses } from '../../../world/creatures'
import { pyreLight, radiusOfFlame } from '../../../world/carriedLight/light'
import type { CarriedLightState, Pyre } from '../../../world/carriedLight/state'
import type { Battle } from '../../../world/state'

export const mostLights = 16
export const innerShare = 0.8
export const outerShare = 1.25

const bossLight = 7
const furthestShown = 80
const growRate = 2.5

export type Lights = ReturnType<typeof createLights>

export const createLights = () => {
  const places = Array.from({ length: mostLights }, () => new Vector3())
  const grown = new Map<Pyre, number>()
  let carried = 0
  let count = 0

  const add = (x: number, z: number, radius: number) => {
    if (count < mostLights && radius > 0.1) places[count++].set(x, z, radius)
  }

  return {
    places,
    follow(battle: Battle, state: CarriedLightState, seconds: number) {
      const share = Math.min(1, seconds * growRate)
      const wanted = radiusOfFlame(state.flame)
      carried = carried ? carried + (wanted - carried) * Math.min(1, share * 3) : wanted
      count = 0
      add(state.bearer.x, state.bearer.z, carried)
      for (const boss of livingBosses(battle)) add(boss.position.x, boss.position.z, bossLight)
      for (const pyre of state.pyres) {
        const before = grown.get(pyre) ?? (pyre.isLit ? pyreLight : 0)
        const radius = before + ((pyre.isLit ? pyreLight : 0) - before) * share
        grown.set(pyre, radius)
        if (Math.hypot(pyre.position.x - state.bearer.x, pyre.position.z - state.bearer.z) < furthestShown) add(pyre.position.x, pyre.position.z, radius)
      }
      for (let index = count; index < mostLights; index++) places[index].set(0, 0, 0)
    },
    brightnessAt(x: number, z: number) {
      let brightest = 0
      for (let index = 0; index < count; index++) {
        const { x: lightX, y: lightZ, z: radius } = places[index]
        const share = (radius * outerShare - Math.hypot(x - lightX, z - lightZ)) / (radius * (outerShare - innerShare))
        brightest = Math.max(brightest, Math.min(1, share))
      }
      return brightest
    },
  }
}
