import { BufferGeometry, DynamicDrawUsage, Float32BufferAttribute, Mesh, type Color } from 'three'
import { groundHeight } from '../../terrain/ground'
import { uploadOnly } from '../instances'
import { glowMaterial } from '../materials'

const capacity = 190
const pointsPerTrail = 13
const secondsBetweenPoints = 0.022
const fadeSeconds = 0.22

type Trail = { owner: object | null; places: Float32Array; width: number; red: number; green: number; blue: number; strength: number; sincePoint: number; isFollowed: boolean }

export type TrailStyle = { width: number; colour: Color }

export const createTrails = () => {
  const vertices = capacity * pointsPerTrail * 2
  const positions = new Float32BufferAttribute(new Float32Array(vertices * 3), 3).setUsage(DynamicDrawUsage)
  const colours = new Float32BufferAttribute(new Float32Array(vertices * 3), 3).setUsage(DynamicDrawUsage)
  const quads = Array.from({ length: capacity * (pointsPerTrail - 1) }, (_, quad) => {
    const corner = (quad + Math.floor(quad / (pointsPerTrail - 1))) * 2
    return [corner, corner + 1, corner + 2, corner + 2, corner + 1, corner + 3]
  })
  const geometry = new BufferGeometry().setAttribute('position', positions).setAttribute('color', colours).setIndex(quads.flat())
  geometry.setDrawRange(0, 0)
  const material = glowMaterial()
  material.vertexColors = true
  material.side = 2
  const mesh = new Mesh(geometry, material)
  mesh.frustumCulled = false
  mesh.renderOrder = 5
  const trails: Trail[] = Array.from({ length: capacity }, () => ({ owner: null, places: new Float32Array(pointsPerTrail * 3), width: 0, red: 0, green: 0, blue: 0, strength: 0, sincePoint: 0, isFollowed: false }))
  const owned = new Map<object, Trail>()

  const claim = (owner: object, x: number, y: number, z: number) => {
    const free = trails.find((trail) => !trail.owner)
    if (!free) return
    free.owner = owner
    free.sincePoint = 0
    for (let point = 0; point < pointsPerTrail; point++) free.places.set([x, y, z], point * 3)
    owned.set(owner, free)
    return free
  }

  const release = (trail: Trail) => {
    if (trail.owner) owned.delete(trail.owner)
    trail.owner = null
  }

  const draw = ({ places, width, red, green, blue, strength }: Trail, slot: number) => {
    for (let point = 0; point < pointsPerTrail; point++) {
      const ahead = Math.max(0, point - 1) * 3
      const behind = Math.min(pointsPerTrail - 1, point + 1) * 3
      const alongX = places[ahead] - places[behind]
      const alongZ = places[ahead + 2] - places[behind + 2]
      const distance = Math.hypot(alongX, alongZ) || 1
      const left = 1 - point / (pointsPerTrail - 1)
      const half = (width * (0.25 + 0.75 * left) * 0.5) / distance
      const light = left * left * strength
      const vertex = (slot * pointsPerTrail + point) * 2
      const [x, y, z] = [places[point * 3], places[point * 3 + 1], places[point * 3 + 2]]
      positions.setXYZ(vertex, x + alongZ * half, y, z - alongX * half)
      positions.setXYZ(vertex + 1, x - alongZ * half, y, z + alongX * half)
      colours.setXYZ(vertex, red * light, green * light, blue * light)
      colours.setXYZ(vertex + 1, red * light, green * light, blue * light)
    }
  }

  return {
    mesh,
    follow(owner: object, x: number, height: number, z: number, { width, colour }: TrailStyle) {
      const y = height + groundHeight(x, z)
      const trail = owned.get(owner) ?? claim(owner, x, y, z)
      if (!trail) return
      trail.places[0] = x
      trail.places[1] = y
      trail.places[2] = z
      trail.width = width
      trail.red = colour.r
      trail.green = colour.g
      trail.blue = colour.b
      trail.strength = 1
      trail.isFollowed = true
    },
    update(seconds: number) {
      let slot = 0
      for (const trail of trails) {
        if (!trail.owner) continue
        if (!trail.isFollowed) trail.strength -= seconds / fadeSeconds
        trail.isFollowed = false
        if (trail.strength <= 0) {
          release(trail)
          continue
        }
        draw(trail, slot++)
        trail.sincePoint += seconds
        if (trail.sincePoint < secondsBetweenPoints) continue
        trail.sincePoint %= secondsBetweenPoints
        trail.places.copyWithin(3, 0, (pointsPerTrail - 1) * 3)
      }
      geometry.setDrawRange(0, slot * (pointsPerTrail - 1) * 6)
      mesh.visible = slot > 0
      if (!slot) return
      uploadOnly(positions, slot * pointsPerTrail * 2)
      uploadOnly(colours, slot * pointsPerTrail * 2)
    },
    clear: () => trails.forEach(release),
  }
}
