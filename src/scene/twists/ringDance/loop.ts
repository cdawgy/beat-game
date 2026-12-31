import { BoxGeometry, BufferAttribute, BufferGeometry, Color, DoubleSide, DynamicDrawUsage, Group, Mesh, MeshBasicMaterial, ShapeUtils, Vector2 } from 'three'
import type { Point } from '../../../world/maths'
import { currentSettings } from '../../../profile/profile'
import { ringReach } from '../../../world/twists/ringDance/ring'
import type { Ring, RingDanceState } from '../../../world/twists/ringDance/state'
import { createInstances } from '../../effects/instances'
import { groundHeight } from '../../terrain/ground'

const corners = 20
const flashBars = 0.45
const burstBars = 0.3
const waves = 3
const gold = new Color('#fff6c8')
const ink = new Color('#241a3c')

export const createLoop = () => {
  const places = new BufferAttribute(new Float32Array(corners * 3), 3).setUsage(DynamicDrawUsage)
  const triangles = new BufferAttribute(new Uint16Array(corners * 3), 1).setUsage(DynamicDrawUsage)
  const geometry = new BufferGeometry().setAttribute('position', places).setIndex(triangles)
  const material = new MeshBasicMaterial({ color: '#ffe680', transparent: true, depthWrite: false, side: DoubleSide })
  const fill = new Mesh(geometry, material)
  fill.frustumCulled = false
  fill.renderOrder = 3
  fill.visible = false
  const edges = createInstances(new BoxGeometry(1, 1, 1), new MeshBasicMaterial(), corners * 2)
  const burst = createInstances(new BoxGeometry(1, 1, 1), new MeshBasicMaterial({ transparent: true, depthWrite: false }), corners * waves)
  const bar = { x: 0, y: 0, z: 0, yaw: 0, scaleX: 0, scaleY: 0.1, scaleZ: 0, colour: gold }
  const sides = Array.from({ length: corners }, () => ({ x: 0, z: 0, yaw: 0, outX: 0, outZ: 0, length: 0 }))
  let sideCount = 0
  let burstOf: Point[] | null = null
  let shown: Point[] | null = null

  const measure = (points: Point[]) => {
    let winding = 0
    for (let index = 0; index < points.length; index++) {
      const from = points[index]
      const to = points[(index + 1) % points.length]
      winding += from.x * to.z - to.x * from.z
    }
    const turn = winding > 0 ? 1 : -1
    sideCount = points.length
    for (let index = 0; index < points.length; index++) {
      const from = points[index]
      const to = points[(index + 1) % points.length]
      const x = to.x - from.x
      const z = to.z - from.z
      const length = Math.hypot(x, z) || 1
      Object.assign(sides[index], { x: (from.x + to.x) / 2, z: (from.z + to.z) / 2, yaw: Math.atan2(x, z), outX: (z / length) * turn, outZ: (-x / length) * turn, length })
    }
  }

  const runOutward = (ring: (Ring & { at: number }) | null, age: number) => {
    if (ring && ring.points !== burstOf) {
      burstOf = ring.points
      measure(ring.points)
    }
    burst.begin()
    const isCalm = currentSettings().reducedMotion
    for (let wave = 0; ring && wave < waves; wave++) {
      const share = isCalm ? (wave + 1) / waves : Math.min(1, age / burstBars) - wave * 0.22
      if (share <= 0) continue
      for (let index = 0; index < sideCount; index++) {
        const side = sides[index]
        const out = share * ringReach
        bar.x = side.x + side.outX * out
        bar.z = side.z + side.outZ * out
        bar.y = 0.5 - wave * 0.08
        bar.yaw = side.yaw
        bar.scaleX = 0.5 - wave * 0.12
        bar.scaleZ = side.length * (1 + out * 0.12)
        burst.add(bar)
      }
    }
    burst.commit()
  }

  const shape = ({ points }: Ring) => {
    points.forEach(({ x, z }, index) => places.setXYZ(index, x, groundHeight(x, z) + 0.3, z))
    const faces = ShapeUtils.triangulateShape(points.map(({ x, z }) => new Vector2(x, z)), [])
    faces.forEach((face, index) => triangles.array.set(face, index * 3))
    geometry.setDrawRange(0, faces.length * 3)
    places.needsUpdate = true
    triangles.needsUpdate = true
  }

  const outline = (points: Point[]) => {
    points.forEach((from, index) => {
      const to = points[(index + 1) % points.length]
      const x = to.x - from.x
      const z = to.z - from.z
      const at = { x: (from.x + to.x) / 2, z: (from.z + to.z) / 2, yaw: Math.atan2(x, z), scaleZ: Math.hypot(x, z) + 0.2 }
      edges.add({ ...at, y: 0.42, scaleX: 0.22, scaleY: 0.12, colour: gold })
      edges.add({ ...at, y: 0.34, scaleX: 0.55, scaleY: 0.08, colour: ink })
    })
  }

  return {
    group: new Group().add(fill, edges.mesh, burst.mesh),
    update({ closing, struck, now }: RingDanceState) {
      const age = struck ? now - struck.at : Infinity
      const flash = age < flashBars ? struck : null
      const ring = closing ?? flash
      material.opacity = flash && !closing ? 0.65 * (1 - age / flashBars) : 0.2
      burst.mesh.material.opacity = flash ? 0.9 * (1 - age / flashBars) : 0
      runOutward(flash, age)
      const points = ring?.points ?? null
      if (points === shown) return
      shown = points
      fill.visible = Boolean(ring)
      edges.begin()
      if (ring) {
        shape(ring)
        outline(ring.points)
      }
      edges.commit()
    },
  }
}
