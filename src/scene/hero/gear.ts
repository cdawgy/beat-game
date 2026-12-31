import { Group, Mesh, type Color, type MeshBasicMaterial, type MeshStandardMaterial, type Object3D } from 'three'
import { highestLevelOf, weapons, passives, isWeapon, type ItemId, type Loadout } from '../../world/arsenal'
import { createRadiantMaterial, createSolidMaterial } from '../items/model'

export type Finish = { solid: MeshStandardMaterial; radiant: MeshBasicMaterial; restingEmissive: Color }

const popSeconds = 0.55
export const solidShade = 0.72
export const radiantShade = 0.78

export const createFinish = (colour = '#241a10', strength = 1): Finish => {
  const solid = createSolidMaterial()
  solid.metalness = 0.15
  solid.emissive.set(colour).multiplyScalar(strength)
  solid.color.setScalar(solidShade)
  const radiant = createRadiantMaterial()
  radiant.color.setScalar(radiantShade)
  return { solid, radiant, restingEmissive: solid.emissive.clone() }
}

export const dress = (object: Object3D, finish: Finish) => {
  object.traverse((child) => {
    if (child instanceof Mesh) child.material = child.userData.isRadiant ? finish.radiant : finish.solid
  })
  return object
}

export const masteryOf = (id: ItemId, loadout: Loadout) => ((loadout[id] ?? 1) - 1) / Math.max(1, highestLevelOf(id) - 1)

export const finishFor = (id: ItemId, loadout: Loadout) => {
  const { colour } = isWeapon(id) ? weapons[id] : passives[id]
  return createFinish(colour, 0.04 + 0.14 * masteryOf(id, loadout) ** 2)
}

export const popper = (pieces: Object3D[]) => {
  const holder = new Group()
  if (pieces.length) holder.add(...pieces)
  return holder
}

export const popScale = (age: number) => {
  if (age >= popSeconds) return 1
  const share = age / popSeconds
  return 1 + Math.sin(share * Math.PI * 2.5) * (1 - share) * 0.6 - (1 - share) ** 3
}
