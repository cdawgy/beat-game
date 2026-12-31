import type { Object3D } from 'three'
import type { Triple } from '../creatures/parts'

export const positioned = <Model extends Object3D>(model: Model, at: Triple, scale = 1, turn: Triple = [0, 0, 0]) => {
  model.position.set(...at)
  model.rotation.set(...turn)
  model.scale.setScalar(scale)
  return model
}

export const placed = (object: Object3D, x: number, y: number, z: number, scale = 1) => {
  object.position.set(x, y, z)
  object.scale.setScalar(scale)
  return object
}
