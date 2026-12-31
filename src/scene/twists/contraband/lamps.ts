import { Group, MeshBasicMaterial, OctahedronGeometry } from 'three'
import { isAwaited, stageOf } from '../../../world/twists/contraband/cycle'
import type { ContrabandState } from '../../../world/twists/contraband/state'
import { createInstances } from '../../effects/instances'
import type { Frame } from '../../frame'
import { songColour } from './horn'
import { createLamp } from './lamp'

const most = 2
const pathDots = 40

export const createLamps = () => {
  const lamps = Array.from({ length: most }, createLamp)
  const dots = createInstances(new OctahedronGeometry(0.4), new MeshBasicMaterial(), pathDots)
  const stars = createInstances(new OctahedronGeometry(0.55), new MeshBasicMaterial(), most * 3)

  return {
    group: new Group().add(...lamps.map((lamp) => lamp.group), dots.mesh, stars.mesh),
    update(frame: Frame, state: ContrabandState) {
      const { barPosition, palette } = frame
      const { bar } = state.clock
      dots.begin()
      stars.begin()
      lamps.forEach((lamp, index) => {
        const shown = state.lamps[index]
        lamp.group.visible = Boolean(shown) && stageOf(shown, bar) !== 'out'
        if (!lamp.group.visible) return
        lamp.update(frame, shown, bar, barPosition - Math.floor(barPosition), songColour(palette))
        if (!isAwaited(shown, bar)) return
        shown.path.slice(1).forEach(({ x, z }) => dots.add({ x, y: 0.35, z, scaleX: 1, scaleY: 0.3, colour: songColour(palette) }))
        for (let star = 0; shown.pays > 1 && star < 3; star++) stars.add({ x: shown.position.x + (star - 1) * 1.4, y: 9.6, z: shown.position.z, colour: songColour(palette) })
      })
      dots.commit()
      stars.commit()
    },
  }
}
