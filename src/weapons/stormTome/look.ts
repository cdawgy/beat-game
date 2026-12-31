import { Group } from 'three'
import type { Anatomy } from '../../scene/hero/anatomy'
import type { Piece, Wearing } from '../../scene/hero/equipment'
import type { WeaponLook } from '../../scene/items/itemLooks'
import { assemble, floating, spinning } from '../../scene/items/model'
import { ring, zigzag } from '../../scene/items/pieces'
import { placed } from '../../scene/items/positioned'
import { stormTome, tempest } from './model'

const tome = ({ anatomy, isEvolved, buildModel }: Wearing): Piece[] => {
  const model = placed(buildModel(), 0, 0, 0, isEvolved ? 0.52 : 0.48)
  model.rotation.x = -0.75
  const holder = placed(new Group(), 1.55, 2.35, 0.35)
  holder.add(model)
  return [{ object: floating(holder, 0.16), parent: anatomy.body }]
}

const stormCrown = ({ head }: Anatomy): Piece[] => {
  const spikes = [0, 1, 2, 3, 4, 5].flatMap((index) => zigzag(index % 2 ? '#9db4ff' : '#e4ecff', [Math.sin(index * 1.047) * 0.62, 0.2, Math.cos(index * 1.047) * 0.62], 0.55))
  const crown = assemble([], [ring(0.62, 0.05, '#cfdcff', [0, 0, 0], [Math.PI / 2, 0, 0]), ...spikes])
  crown.position.y = 0.9
  crown.userData.isStorm = true
  return [{ object: floating(spinning(crown, 0.3), 0.06), parent: head }]
}

export const look: WeaponLook = { model: stormTome, divineModel: tempest, worn: tome, ascended: stormCrown, effect: 'shared' }
