import { AdditiveBlending, ConeGeometry, DynamicDrawUsage, Group, InstancedMesh, MeshBasicMaterial, Object3D, RingGeometry, TorusGeometry } from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { drape } from '../terrain/drape'

const capacity = 8
const spikes = 7

const createCrownGeometry = () => {
  const band = new TorusGeometry(1, 0.11, 5, 24).rotateX(Math.PI / 2).toNonIndexed()
  const points = Array.from({ length: spikes }, (_, index) => {
    const angle = (index / spikes) * Math.PI * 2
    return new ConeGeometry(0.2, 0.9, 4).translate(Math.sin(angle), 0.45, Math.cos(angle)).toNonIndexed()
  })
  return mergeGeometries([band, ...points])
}

const instanced = (mesh: InstancedMesh) => {
  mesh.frustumCulled = false
  mesh.instanceMatrix.setUsage(DynamicDrawUsage)
  mesh.count = 0
  return mesh
}

export const createWardenCrowns = () => {
  const crowns = instanced(new InstancedMesh(createCrownGeometry(), new MeshBasicMaterial({ color: '#ffd24a' }), capacity))
  const haloes = instanced(new InstancedMesh(createCrownGeometry(), new MeshBasicMaterial({ color: '#ff8a10', transparent: true, opacity: 0.35, blending: AdditiveBlending, depthWrite: false }), capacity))
  const circles = instanced(
    new InstancedMesh(new RingGeometry(0.8, 1, 40).rotateX(-Math.PI / 2), drape(new MeshBasicMaterial({ color: '#ffa012', transparent: true, opacity: 0.85, blending: AdditiveBlending, depthWrite: false })), capacity),
  )
  const layers = [crowns, haloes, circles]
  const marker = new Object3D()

  const place = (mesh: InstancedMesh, x: number, y: number, z: number, turn: number, size: number) => {
    marker.position.set(x, y, z)
    marker.rotation.y = turn
    marker.scale.setScalar(size)
    marker.updateMatrix()
    mesh.setMatrixAt(mesh.count++, marker.matrix)
  }

  return {
    group: new Group().add(...layers),
    clear() {
      for (const layer of layers) layer.count = 0
    },
    add(x: number, crownHeight: number, z: number, radius: number, elapsed: number, beatPulse: number) {
      if (crowns.count >= capacity) return
      const size = radius * 0.8 * (1 + beatPulse * 0.14)
      place(crowns, x, crownHeight, z, elapsed * 1.4, size)
      place(haloes, x, crownHeight - 0.1, z, elapsed * 1.4, size * 1.3)
      place(circles, x, 0.32, z, -elapsed, radius * 2.2 * (1 + beatPulse * 0.14))
    },
    commit() {
      for (const layer of layers) layer.instanceMatrix.needsUpdate = true
    },
  }
}
