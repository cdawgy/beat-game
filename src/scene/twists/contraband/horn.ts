import { BufferGeometry, Float32BufferAttribute, Vector3, type Color } from 'three'

const rings = 16
const sides = 5
const turns = 1.6

const nearlyWhite = 2.6

export const songColour = ([first, second]: Color[]) => (second.r + second.g + second.b > nearlyWhite ? first : second)

const centreAt = (share: number) => {
  const angle = share * turns * Math.PI * 2
  const reach = 0.62 * (1 - share * 0.75)
  return new Vector3(Math.sin(angle) * reach, share * 0.9, Math.cos(angle) * reach)
}

export const createHornGeometry = () => {
  const points: number[] = []
  const faces: number[] = []
  for (let ring = 0; ring <= rings; ring++) {
    const share = ring / rings
    const centre = centreAt(share)
    const outward = new Vector3(centre.x, 0, centre.z).normalize()
    const up = new Vector3(0, 1, 0)
    const thickness = 0.04 + (1 - share) * 0.24
    for (let side = 0; side < sides; side++) {
      const angle = (side / sides) * Math.PI * 2
      const point = centre.clone().addScaledVector(outward, Math.cos(angle) * thickness).addScaledVector(up, Math.sin(angle) * thickness)
      points.push(point.x, point.y, point.z)
    }
  }
  for (let ring = 0; ring < rings; ring++) {
    for (let side = 0; side < sides; side++) {
      const a = ring * sides + side
      const b = ring * sides + ((side + 1) % sides)
      faces.push(a, b, a + sides, b, b + sides, a + sides)
    }
  }
  const geometry = new BufferGeometry()
  geometry.setAttribute('position', new Float32BufferAttribute(points, 3))
  geometry.setIndex(faces)
  return geometry
}
