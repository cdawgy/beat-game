import { DoubleSide, Group, Mesh, MeshBasicMaterial, MeshStandardMaterial, type BufferGeometry, type Object3D } from 'three'
import { combine } from '../creatures/parts'

export const createSolidMaterial = () => new MeshStandardMaterial({ vertexColors: true, flatShading: true, roughness: 0.45, metalness: 0.25, emissive: '#241a10' })
export const createRadiantMaterial = () => new MeshBasicMaterial({ vertexColors: true, side: DoubleSide })

const solidMaterial = createSolidMaterial()
const radiantMaterial = createRadiantMaterial()

export const assemble = (solid: BufferGeometry[], radiant: BufferGeometry[] = [], ...children: Object3D[]) => {
  const group = new Group()
  if (solid.length) group.add(new Mesh(combine(solid), solidMaterial))
  if (radiant.length) {
    const glowing = new Mesh(combine(radiant), radiantMaterial)
    glowing.userData.isRadiant = true
    group.add(glowing)
  }
  if (children.length) group.add(...children)
  return group
}

export const spinning = (object: Object3D, turnsPerSecond: number, axis: 'y' | 'z' = 'y') => {
  object.userData.spin = { axis, speed: turnsPerSecond * Math.PI * 2 }
  return object
}

export const floating = (object: Object3D, height: number, phase = 0) => {
  object.userData.float = { height, phase, restingY: object.position.y }
  return object
}

export const animateModel = (model: Object3D, elapsed: number) =>
  model.traverse((child) => {
    const { spin, float } = child.userData
    if (spin) child.rotation[spin.axis as 'y' | 'z'] = elapsed * spin.speed
    if (float) child.position.y = float.restingY + Math.sin(elapsed * 2.4 + float.phase) * float.height
  })

export const disposeModel = (model: Object3D) =>
  model.traverse((child) => {
    if (child instanceof Mesh) child.geometry.dispose()
  })
