import { Color, DynamicDrawUsage, Group, InstancedMesh, MeshBasicMaterial, Object3D, PlaneGeometry } from 'three'

const capacity = 96
const towardCamera = -Math.atan2(27, 18)
const thickness = 0.24
const border = 0.07

const healthy = new Color(0.08, 0.55, 0.14)
const wounded = new Color(0.75, 0.38, 0.02)

const createLayer = (width: number, colour: string, order: number) => {
  const geometry = new PlaneGeometry(1, 1).translate(width, 0, 0)
  const material = new MeshBasicMaterial({ color: colour, depthTest: false, depthWrite: false, transparent: true, fog: false })
  const mesh = new InstancedMesh(geometry, material, capacity)
  mesh.frustumCulled = false
  mesh.renderOrder = order
  mesh.instanceMatrix.setUsage(DynamicDrawUsage)
  mesh.count = 0
  return mesh
}

export const createHealthBars = () => {
  const group = new Group()
  const backs = createLayer(0, '#0b0a18', 10)
  const fills = createLayer(0.5, '#ffffff', 11)
  fills.setColorAt(0, healthy)
  group.add(backs, fills)
  const marker = new Object3D()
  marker.rotation.x = towardCamera

  return {
    group,
    clear() {
      backs.count = fills.count = 0
    },
    add(x: number, y: number, z: number, width: number, share: number) {
      if (backs.count >= capacity) return
      marker.position.set(x, y, z)
      marker.scale.set(width + border * 2, thickness + border * 2, 1)
      marker.updateMatrix()
      backs.setMatrixAt(backs.count++, marker.matrix)
      marker.position.x = x - width / 2
      marker.scale.set(width * Math.max(0, share), thickness, 1)
      marker.updateMatrix()
      fills.setMatrixAt(fills.count, marker.matrix)
      fills.setColorAt(fills.count++, share > 0.45 ? healthy : wounded)
    },
    commit() {
      backs.instanceMatrix.needsUpdate = true
      fills.instanceMatrix.needsUpdate = true
      if (fills.instanceColor) fills.instanceColor.needsUpdate = true
    },
  }
}
