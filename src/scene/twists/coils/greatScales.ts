import { Group } from 'three'
import { barsToWakeScale } from '../../../world/coils/scales'
import { coilsOf } from '../../../world/coils/state'
import { heightAt } from '../../../world/mapOf'
import type { Landmark, RealmMap } from '../../../world/realmMap'
import type { Frame } from '../../frame'
import { createGroundRing } from '../../quest/groundRing'
import { createLightColumn } from '../../quest/lightColumn'
import { standing } from '../../quest/questPiece'
import { createPropMaterials } from '../../world/instances'
import { buildProp, gem, glow, tube } from '../../world/parts'

const plateColour = '#2c6a5c'
const ridgeColour = '#5aa890'
const wokenColour = '#fff6d0'

const createPlate = (hex: string) =>
  buildProp([
    tube(plateColour, 3.4, 3.9, 0.3, [0, 0.15, 0], undefined, 6),
    ...[0, 1, 2, 3, 4, 5].map((side) => {
      const angle = (side / 6) * Math.PI * 2
      return gem(ridgeColour, [0.9, 0.3, 1.5], [Math.sin(angle) * 2.3, 0.35, Math.cos(angle) * 2.3], [0, angle, 0])
    }),
    gem(ridgeColour, [1.4, 0.7, 2], [0, 0.4, 0]),
    glow(gem(hex, [0.35, 0.45, 1.3], [0, 0.95, 0])),
  ])

const createScale = (map: RealmMap, { position, radius }: Landmark, hex: string) => {
  const materials = createPropMaterials()
  const plate = standing(createPlate(hex), materials)
  plate.position.set(position.x, heightAt(map, position), position.z)
  const ring = createGroundRing(hex, position.x, position.z, radius)
  const column = createLightColumn(hex, 0.9)
  column.mesh.position.copy(plate.position)
  return { group: new Group().add(plate, ring.mesh, column.mesh), materials, ring, column }
}

export const createGreatScales = (map: RealmMap, hex: string) => {
  const pieces = map.landmarks.map((landmark) => createScale(map, landmark, hex))
  return {
    group: new Group().add(...pieces.map(({ group }) => group)),
    update({ battle, beatPulse }: Frame) {
      const state = coilsOf(battle)
      pieces.forEach(({ materials, ring, column }, index) => {
        const isWoken = battle.quest.landmarksDone[index]
        const filled = isWoken ? 1 : Math.min(1, (state?.barsHeld[index] ?? 0) / barsToWakeScale)
        const hum = state?.heldScale === index ? 0.3 : 0
        materials.glow.color.setScalar(0.7 + filled * 0.7 + hum + beatPulse * 0.3)
        ring.uniforms.filled.value = filled
        ring.uniforms.brightness.value = isWoken ? 0.35 : 0.8 + filled * 0.5 + hum + beatPulse * 0.2
        if (isWoken) ring.uniforms.colour.value.set(wokenColour)
        column.shine(isWoken ? 0.18 : 0.24 + filled * 0.4 + hum * 0.4 + beatPulse * 0.08)
      })
    },
  }
}
