import { AdditiveBlending, DynamicDrawUsage, InstancedMesh, MeshBasicMaterial, Object3D, RingGeometry } from 'three'
import { drape } from '../terrain/drape'

const capacity = 64

export const createEliteHalos = () => {
  const geometry = new RingGeometry(0.72, 1, 24).rotateX(-Math.PI / 2)
  const material = drape(new MeshBasicMaterial({ color: '#ffc21f', blending: AdditiveBlending, transparent: true, depthWrite: false, opacity: 0.75 }))
  const mesh = new InstancedMesh(geometry, material, capacity)
  mesh.frustumCulled = false
  mesh.instanceMatrix.setUsage(DynamicDrawUsage)
  mesh.count = 0
  const marker = new Object3D()

  return {
    mesh,
    clear() {
      mesh.count = 0
    },
    add(x: number, z: number, radius: number, turn: number, beatPulse: number) {
      if (mesh.count >= capacity) return
      marker.position.set(x, 0.14, z)
      marker.rotation.y = turn
      marker.scale.setScalar(radius * (1 + beatPulse * 0.2))
      marker.updateMatrix()
      mesh.setMatrixAt(mesh.count++, marker.matrix)
    },
    commit() {
      mesh.instanceMatrix.needsUpdate = true
    },
  }
}
