import { Group, InstancedMesh, MeshBasicMaterial, MeshLambertMaterial, Object3D, type BufferGeometry, type Material } from 'three'
import type { Prop } from './parts'

export type Placement = { x: number; y?: number; z: number; turn?: number; size?: number; height?: number }
export type PropMaterials = { solid: Material; glow: MeshBasicMaterial }

const chunkLength = 32

export const createPropMaterials = (): PropMaterials => ({
  solid: new MeshLambertMaterial({ vertexColors: true, flatShading: true }),
  glow: new MeshBasicMaterial({ vertexColors: true }),
})

export const chunkByDistance = <Item extends { x: number; z: number }>(items: Item[]) => {
  const chunks = new Map<string, Item[]>()
  for (const item of items) {
    const key = `${Math.floor(item.x / chunkLength)},${Math.floor(item.z / chunkLength)}`
    const chunk = chunks.get(key)
    if (chunk) chunk.push(item)
    else chunks.set(key, [item])
  }
  return [...chunks.values()]
}

export const placeInstances = (geometry: BufferGeometry, material: Material, placements: Placement[]) => {
  const mesh = new InstancedMesh(geometry, material, placements.length)
  const placer = new Object3D()
  placements.forEach(({ x, y = 0, z, turn = 0, size = 1, height = 1 }, index) => {
    placer.position.set(x, y, z)
    placer.rotation.set(0, turn, 0)
    placer.scale.set(size, size * height, size)
    placer.updateMatrix()
    mesh.setMatrixAt(index, placer.matrix)
  })
  mesh.computeBoundingSphere()
  return mesh
}

export const scatterProp = (prop: Prop, materials: PropMaterials, placements: Placement[]) => {
  const group = new Group()
  for (const chunk of chunkByDistance(placements)) {
    if (prop.solid) group.add(placeInstances(prop.solid, materials.solid, chunk))
    if (prop.glow) group.add(placeInstances(prop.glow, materials.glow, chunk))
  }
  return group
}
