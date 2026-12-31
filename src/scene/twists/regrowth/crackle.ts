import { Color, MeshBasicMaterial, OctahedronGeometry } from 'three'
import { centreOfPatch, colours, patchSize, sidesOfPatch } from '../../../world/twists/regrowth/sheet'
import { createInstances } from '../../effects/instances'

const capacity = 1500
const alongSide = [-2.1, -0.7, 0.7, 2.1]
const white = new Color('#ffffff')

export const createCrackle = () => {
  const shards = createInstances(new OctahedronGeometry(0.3), new MeshBasicMaterial(), capacity)
  let shownMarks: number[] | null = null
  let shownLength = -1

  const lay = (marked: number[], sheet: Uint8Array, isFlood: boolean) => {
    shards.begin()
    for (const patch of marked) {
      const { x, z } = centreOfPatch(patch)
      sidesOfPatch(patch).forEach((side, direction) => {
        if (side < 0 || (!isFlood && sheet[side] !== colours.ash)) return
        const isUpright = direction < 2
        const out = (direction % 2 ? 1 : -1) * patchSize * 0.45
        alongSide.forEach((along, index) =>
          shards.add({
            x: x + (isUpright ? out : along), y: 0.4 + (index % 2) * 0.25, z: z + (isUpright ? along : out),
            yaw: along + patch, scaleX: 0.55, scaleY: 1.4 - (index % 2) * 0.6, scaleZ: 0.55, colour: white,
          }),
        )
      })
    }
    shards.commit()
  }

  return {
    mesh: shards.mesh,
    update(marked: number[], sheet: Uint8Array, isFlood: boolean, pulse: number) {
      if (marked !== shownMarks || marked.length !== shownLength) {
        shownMarks = marked
        shownLength = marked.length
        lay(marked, sheet, isFlood)
      }
      shards.mesh.position.y = pulse * 0.22
    },
  }
}
