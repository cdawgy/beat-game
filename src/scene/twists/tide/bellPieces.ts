import { Color, Group } from 'three'
import { heightAt } from '../../../world/mapOf'
import type { RealmMap } from '../../../world/realmMap'
import type { Bell } from '../../../world/tide/state'
import type { Frame } from '../../frame'
import { createGroundRing } from '../../quest/groundRing'
import { createLightColumn } from '../../quest/lightColumn'
import { standing } from '../../quest/questPiece'
import type { PropMaterials } from '../../world/instances'
import { box, buildProp, gem, glow, hoop, rock, tube } from '../../world/parts'

const pivotHeight = 4.4
const swingReach = 0.5
const waiting = new Color('#8fe8ff')
const rung = new Color('#ffd27a')

const createFrame = () =>
  buildProp([
    rock('#5c6a70', [1.3, 0.5, 1], [-2, 0.3, 0]),
    rock('#5c6a70', [1.3, 0.5, 1], [2, 0.3, 0]),
    box('#4a3628', [0.45, 4.6, 0.45], [-1.9, 2.4, 0], [0, 0, -0.07]),
    box('#4a3628', [0.45, 4.6, 0.45], [1.9, 2.4, 0], [0, 0, 0.07]),
    box('#5a4230', [4.6, 0.5, 0.6], [0, 4.7, 0]),
    box('#3f8f72', [0.9, 0.2, 0.66], [-1.2, 4.95, 0]),
    glow(gem('#7fe8d8', [0.22, 0.35, 0.22], [0, 5.35, 0])),
  ])

const createBell = () =>
  buildProp([
    tube('#c8a04a', 0.55, 0.85, 1.3, [0, -1.15, 0], undefined, 8),
    tube('#c8a04a', 0.3, 0.55, 0.4, [0, -0.3, 0], undefined, 8),
    tube('#e0bc66', 0.85, 1.15, 0.4, [0, -2, 0], undefined, 8),
    hoop('#8a6c30', 0.24, 0.09, Math.PI * 2, [0, -0.02, 0]),
    gem('#6a5228', [0.24, 0.4, 0.24], [0, -2.3, 0]),
    box('#3f8f72', [0.5, 0.35, 0.08], [0.2, -1.2, 0.7]),
  ])

const createBellPiece = (map: RealmMap, bell: Bell, materials: PropMaterials) => {
  const { x, z } = bell.position
  const pivot = new Group().add(standing(createBell(), materials))
  pivot.position.y = pivotHeight
  const column = createLightColumn('#8fe8ff', 1)
  const stand = new Group().add(standing(createFrame(), materials), pivot, column.mesh)
  stand.position.set(x, heightAt(map, bell.position), z)
  const ring = createGroundRing('#7fe8d8', x, z, bell.radius)
  let swing = 0

  return {
    group: new Group().add(stand, ring.mesh),
    update({ barPosition, beatPulse, seconds }: Frame, { charge, isRung, isRinging }: Bell, isUnderWater: boolean, isStill: boolean) {
      swing += ((isRinging ? 1 : 0) - swing) * Math.min(1, seconds * 3)
      pivot.rotation.z = isStill ? 0 : Math.sin(barPosition * Math.PI * 2) * swingReach * swing
      ring.uniforms.filled.value = isRung ? 1 : charge
      ring.uniforms.brightness.value = isRung ? 0.3 : isUnderWater ? 0.4 : 0.85 + beatPulse * 0.35
      column.shine(isRung ? 0.22 : (isUnderWater ? 0.12 : 0.34) + beatPulse * 0.14, isRung ? rung : waiting)
    },
  }
}

export const createBellPieces = (map: RealmMap, bells: Bell[], materials: PropMaterials) => bells.map((bell) => createBellPiece(map, bell, materials))
