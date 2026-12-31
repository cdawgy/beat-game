import { Color, Group } from 'three'
import type { StonePair } from '../../../world/echo/state'
import { barsToWake, stoneReach } from '../../../world/echo/stones'
import { heightAt } from '../../../world/mapOf'
import type { RealmMap } from '../../../world/realmMap'
import type { Frame } from '../../frame'
import { createGroundRing } from '../../quest/groundRing'
import { createLightColumn } from '../../quest/lightColumn'
import { standing } from '../../quest/questPiece'
import { createPropMaterials } from '../../world/instances'
import { box, buildProp, gem, glow, tube } from '../../world/parts'

const waitingColour = '#b9a2ff'
const wokenColour = '#eef2ff'

const createStone = () =>
  buildProp([
    tube('#70708c', 1.3, 1.6, 0.3, [0, 0.15, 0], undefined, 7),
    glow(tube('#8a74d8', 0.85, 0.85, 0.06, [0, 0.33, 0], undefined, 7)),
    ...[0, 1, 2].flatMap((side) => {
      const angle = (side / 3) * Math.PI * 2 + 0.5
      const x = Math.sin(angle) * 1.55
      const z = Math.cos(angle) * 1.55
      return [box('#8c8ca8', [0.36, 1.3, 0.28], [x, 0.65, z], [0, angle, 0]), glow(gem('#cbb8ff', [0.14, 0.26, 0.14], [x, 1.55, z]))]
    }),
  ])

export const createEchoStones = (map: RealmMap, pairs: StonePair[]) => {
  const group = new Group()
  const pieces = pairs.map(({ stones }) => {
    const materials = createPropMaterials()
    const rings = stones.map((stone) => {
      const stand = standing(createStone(), materials)
      stand.position.set(stone.x, heightAt(map, stone), stone.z)
      const ring = createGroundRing(waitingColour, stone.x, stone.z, stoneReach)
      const column = createLightColumn(waitingColour, 0.7)
      column.mesh.position.copy(stand.position)
      group.add(stand, ring.mesh, column.mesh)
      return { ring, column }
    })
    return { materials, rings }
  })
  const colour = new Color()

  return {
    group,
    update({ battle, beatPulse, elapsed }: Frame) {
      pieces.forEach(({ materials, rings }, index) => {
        const { barsFilled, isFilling } = pairs[index]
        const isWoken = battle.quest.landmarksDone[index]
        const filled = isWoken ? 1 : Math.min(1, barsFilled / barsToWake)
        const hum = isFilling ? 0.3 + Math.sin(elapsed * 9) * 0.08 : 0
        materials.glow.color.setScalar(0.6 + filled * 0.9 + hum + beatPulse * 0.25)
        colour.set(isWoken ? wokenColour : waitingColour)
        for (const { ring, column } of rings) {
          ring.uniforms.filled.value = filled
          ring.uniforms.colour.value.copy(colour)
          ring.uniforms.brightness.value = isWoken ? 0.35 : 0.7 + filled * 0.6 + hum + beatPulse * 0.2
          column.mesh.material.uniforms.colour.value.copy(colour)
          column.shine(isWoken ? 0.22 : 0.2 + filled * 0.45 + beatPulse * 0.08)
        }
      })
    },
  }
}
