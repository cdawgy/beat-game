import { Group } from 'three'
import { darknessOf, isMorning } from '../../../world/carriedLight/daylight'
import { lightOf } from '../../../world/carriedLight/light'
import { sealedMapOf } from '../../../world/mapOf'
import type { BattleEvents } from '../../../world/state'
import type { Frame, ReactiveLayer } from '../../frame'
import { groundHeight } from '../../terrain/ground'
import { createBearerFlame } from './bearerFlame'
import { createDarkness } from './darkness'
import { createEyes } from './eyes'
import { createLights } from './lights'
import { createPyres } from './pyreModels'

const nightfallRate = 0.8
const sunriseRate = 0.35

export const createCarriedLightScene = (): ReactiveLayer => {
  const group = new Group()
  const lights = createLights()
  const darkness = createDarkness(lights)
  const eyes = createEyes(lights)
  const bearer = createBearerFlame()
  group.add(darkness.group, eyes.mesh, bearer.group)
  let pyres: ReturnType<typeof createPyres> | null = null
  let depth: number | null = null
  let morning = 0

  return {
    group,
    react(events: BattleEvents) {
      pyres?.react(events)
    },
    update(frame: Frame) {
      const { battle, player, seconds } = frame
      const state = lightOf(battle)
      if (!state) return
      if (!pyres) {
        pyres = createPyres(sealedMapOf(battle), state)
        group.add(pyres.group)
      }
      const rate = Math.min(1, seconds * (isMorning(battle) ? sunriseRate : nightfallRate))
      const wanted = darknessOf(battle)
      depth = depth === null ? wanted : depth + (wanted - depth) * rate
      morning += ((isMorning(battle) ? 1 : 0) - morning) * rate
      const { x, z } = player.position
      lights.follow(battle, state, seconds)
      darkness.update(x, groundHeight(x, z), z, depth, morning)
      bearer.update(frame, state)
      eyes.update(frame, depth)
      pyres.update(frame, state)
    },
  }
}
