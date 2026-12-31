import { Box3, Group, Vector3 } from 'three'
import { isWeapon, type ItemId } from '../../world/arsenal'
import { relicLooks, weaponLooks } from './itemLooks'

const plainHeight = 2
const evolvedHeight = 2.4

const buildShape = (id: ItemId, isEvolved: boolean) => {
  if (!isWeapon(id)) return relicLooks[id].model()
  return isEvolved ? weaponLooks[id].divineModel() : weaponLooks[id].model()
}

export const buildItemModel = (id: ItemId, isEvolved: boolean): Group => {
  const shape = buildShape(id, isEvolved)
  const bounds = new Box3().setFromObject(shape)
  const size = bounds.getSize(new Vector3())
  const scale = (isEvolved && isWeapon(id) ? evolvedHeight : plainHeight) / Math.max(size.y, size.x * 0.85)
  shape.scale.setScalar(scale)
  shape.position.copy(bounds.getCenter(new Vector3())).multiplyScalar(-scale)
  const model = new Group()
  model.add(shape)
  return model
}
