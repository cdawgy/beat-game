import { Color, DynamicDrawUsage, InstancedMesh, Object3D, type BufferAttribute, type BufferGeometry, type Material } from 'three'
import { groundHeight } from '../terrain/ground'

const placement = new Object3D()
placement.rotation.order = 'YXZ'
const white = new Color(1, 1, 1)

export type Placement = {
  x: number
  y: number
  z: number
  yaw?: number
  pitch?: number
  roll?: number
  scaleX?: number
  scaleY?: number
  scaleZ?: number
  colour?: Color
}

export const uploadOnly = (attribute: BufferAttribute, count: number) => {
  attribute.clearUpdateRanges()
  attribute.addUpdateRange(0, count * attribute.itemSize)
  attribute.needsUpdate = true
}

export const createInstances = (geometry: BufferGeometry, material: Material, capacity: number, isDraped = false) => {
  const mesh = new InstancedMesh(geometry, material, capacity)
  mesh.instanceMatrix.setUsage(DynamicDrawUsage)
  mesh.frustumCulled = false
  mesh.setColorAt(0, white)
  mesh.instanceColor!.setUsage(DynamicDrawUsage)
  mesh.count = 0
  let isPrepared = false
  mesh.onAfterRender = () => {
    isPrepared = true
  }

  return {
    mesh,
    begin() {
      mesh.count = 0
    },
    add({ x, y, z, yaw = 0, pitch = 0, roll = 0, scaleX = 1, scaleY = scaleX, scaleZ = scaleX, colour = white }: Placement) {
      if (mesh.count >= capacity) return -1
      placement.position.set(x, isDraped ? y : y + groundHeight(x, z), z)
      placement.rotation.set(pitch, yaw, roll)
      placement.scale.set(scaleX, scaleY, scaleZ)
      placement.updateMatrix()
      mesh.setMatrixAt(mesh.count, placement.matrix)
      mesh.setColorAt(mesh.count, colour)
      return mesh.count++
    },
    commit() {
      mesh.visible = mesh.count > 0 || !isPrepared
      if (!mesh.count) return
      uploadOnly(mesh.instanceMatrix, mesh.count)
      uploadOnly(mesh.instanceColor!, mesh.count)
    },
  }
}

export const yawTowards = (heading: { x: number; z: number }) => Math.atan2(heading.x, heading.z)
