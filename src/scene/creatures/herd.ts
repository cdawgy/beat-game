import { Color, DynamicDrawUsage, InstancedBufferAttribute, InstancedMesh, type BufferGeometry, type Material, type Matrix4 } from 'three'
import { sculpt, type Creature } from './creature'

export type Species = { creature: Creature; geometry: BufferGeometry; height: number }

const plain = new Color(1, 1, 1)

export const prepareForHerd = (geometry: BufferGeometry, capacity: number) => {
  const flashes = new InstancedBufferAttribute(new Float32Array(capacity), 1)
  return geometry.setAttribute('instanceFlash', flashes.setUsage(DynamicDrawUsage))
}

export const breed = (creature: Creature, capacity: number): Species => {
  const geometry = prepareForHerd(sculpt(creature), capacity)
  return { creature, geometry, height: geometry.boundingBox?.max.y ?? 0 }
}

export const createHerd = (species: Species, skin: Material, capacity: number) => {
  const mesh = new InstancedMesh(species.geometry, skin, capacity)
  mesh.frustumCulled = false
  mesh.instanceMatrix.setUsage(DynamicDrawUsage)
  mesh.setColorAt(0, plain)
  mesh.instanceColor?.setUsage(DynamicDrawUsage)
  mesh.count = 0
  let current = species

  return {
    mesh,
    species: () => current,
    become(next: Species, nextSkin: Material) {
      current = next
      mesh.geometry = next.geometry
      mesh.material = nextSkin
    },
    clear() {
      mesh.count = 0
    },
    add(matrix: Matrix4, tint: Color, flash: number) {
      if (mesh.count >= capacity) return
      mesh.setMatrixAt(mesh.count, matrix)
      mesh.setColorAt(mesh.count, tint)
      current.geometry.getAttribute('instanceFlash').setX(mesh.count, flash)
      mesh.count += 1
    },
    commit() {
      mesh.instanceMatrix.needsUpdate = true
      if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true
      current.geometry.getAttribute('instanceFlash').needsUpdate = true
    },
  }
}

export type Herd = ReturnType<typeof createHerd>
