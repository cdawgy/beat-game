import { Group } from 'three'
import { sealedMapOf } from '../../../world/mapOf'
import { currentRealm } from '../../../world/progress'
import type { Frame, ReactiveLayer } from '../../frame'
import { scaleColours, usualScaleColour } from './colours'
import { createGreatScales } from './greatScales'
import { createGroundScales } from './groundScales'

export const createCoilsLayer = (): ReactiveLayer => {
  const ground = createGroundScales()
  const group = new Group().add(ground.group)
  let great: ReturnType<typeof createGreatScales> | null = null

  return {
    group,
    react() {},
    update(frame: Frame) {
      if (!great && frame.battle.quest.kind === 'twist') {
        great = createGreatScales(sealedMapOf(frame.battle), scaleColours[currentRealm(frame.battle).id] ?? usualScaleColour)
        group.add(great.group)
      }
      ground.update(frame)
      great?.update(frame)
    },
  }
}
