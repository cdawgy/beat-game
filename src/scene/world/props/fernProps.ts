import { BufferGeometry, Float32BufferAttribute } from 'three'
import { box, buildProp, cone, gem, glow, rock, tube, type Part, type Triple } from '../parts'

const stone = '#6c6a52'
const stoneShade = '#4a4936'
const moss = '#4f8a3c'
const mossLight = '#74b04a'
const frond = '#3f9a55'
const frondLight = '#6fe08a'
const clay = '#c07040'
const glaze = '#2f78a8'
const glazeLight = '#58a8c8'
const clayShade = '#8a4a2c'
const cane = '#b8b05a'
const amber = '#ffd24a'
const smoke = '#b8c4b8'

const blade = (hex: string, from: Triple, mid: Triple, tip: Triple, width: number): Part => {
  const [dx, dz] = [tip[0] - from[0], tip[2] - from[2]]
  const reach = Math.hypot(dx, dz) || 1
  const side: Triple = [(-dz / reach) * width, 0, (dx / reach) * width]
  const left = [mid[0] + side[0], mid[1], mid[2] + side[2]]
  const right = [mid[0] - side[0], mid[1], mid[2] - side[2]]
  const faces = [from, left, tip, from, tip, right, from, tip, left, from, right, tip]
  const geometry = new BufferGeometry().setAttribute('position', new Float32BufferAttribute(faces.flat(), 3))
  geometry.computeVertexNormals()
  return { geometry, hex, isGlow: false }
}

const fronds = (count: number, reach: number, height: number, width: number, start = 0): Part[] =>
  Array.from({ length: count }, (_, index) => {
    const angle = start + (index / count) * Math.PI * 2
    const far = reach * (index % 2 ? 0.75 : 1)
    const [x, z] = [Math.sin(angle), Math.cos(angle)]
    return blade(index % 2 ? frondLight : frond, [0, height * 0.35, 0], [x * far * 0.55, height * (index % 2 ? 1.15 : 1), z * far * 0.55], [x * far, height * 0.6, z * far], width)
  })

export const giantFern = () =>
  buildProp([
    tube('#5a4a2a', 0.18, 0.34, 1.2, [0, 0.6, 0]),
    rock(stoneShade, [1.5, 0.55, 1.5], [0, 0.2, 0]),
    rock(moss, [1.15, 0.35, 1.15], [0.1, 0.65, 0]),
    ...fronds(8, 2.2, 2.2, 0.45),
    ...fronds(5, 1.3, 2.9, 0.3, 0.5),
    glow(gem(amber, [0.14, 0.2, 0.14], [0, 2.05, 0])),
  ])

export const terraceSteps = () =>
  buildProp([
    ...[0, 1, 2].flatMap((level) => {
      const width = 3 - level * 0.85
      const y = level * 0.55
      return [box(level % 2 ? stone : stoneShade, [width, 0.55, width * 0.8], [0, y + 0.27, -level * 0.3]), box(level % 2 ? mossLight : moss, [width + 0.14, 0.12, width * 0.8 + 0.14], [0, y + 0.58, -level * 0.3])]
    }),
    ...[-0.9, -0.3, 0.3, 0.9].map((x, index) => box(stoneShade, [0.08, 0.5, 0.08], [x, 0.27, 1.23 - (index % 2) * 0.02])),
    cone(frondLight, 0.2, 0.5, [0.25, 1.95, -0.7], undefined, 5),
    cone(frond, 0.18, 0.4, [-0.35, 1.9, -0.45], undefined, 5),
    glow(gem(amber, [0.09, 0.09, 0.09], [-1.1, 0.75, 0.85])),
  ])

export const clayChimney = () =>
  buildProp([
    tube(clayShade, 0.5, 0.7, 0.5, [0, 0.25, 0], undefined, 8),
    tube(clay, 0.3, 0.5, 1.5, [0, 1.2, 0], undefined, 8),
    tube(clayShade, 0.4, 0.34, 0.2, [0, 2.02, 0], undefined, 8),
    glow(tube(amber, 0.22, 0.22, 0.05, [0, 2.14, 0], undefined, 8)),
    glow(box(amber, [0.24, 0.24, 0.08], [0, 0.45, 0.62], [-0.35, 0, 0])),
    rock(smoke, [0.24, 0.2, 0.24], [0.08, 2.5, 0]),
    rock(smoke, [0.34, 0.28, 0.34], [0.3, 2.95, -0.1]),
    rock(smoke, [0.44, 0.34, 0.44], [0.65, 3.45, -0.15]),
  ])

export const caneClump = () =>
  buildProp(
    [[0, 0], [0.35, 0.15], [-0.3, 0.2], [0.1, -0.35], [-0.2, -0.25]].flatMap(([x, z], index) => {
      const height = 1.3 + (index % 3) * 0.4
      return [
        tube(cane, 0.07, 0.09, height, [x, height / 2, z], [z * 0.2, 0, -x * 0.2], 5),
        blade(frondLight, [x * 1.2, height, z * 1.2], [x * 2.2, height + 0.3, z * 2.2], [x * 3, height, z * 3], 0.14),
      ]
    }),
  )

export const fernTuft = () => buildProp(fronds(6, 0.85, 0.6, 0.18))

export const mossStone = () =>
  buildProp([
    rock(stone, [0.75, 0.5, 0.7], [0, 0.38, 0]),
    rock(moss, [0.62, 0.22, 0.56], [-0.03, 0.78, 0]),
    rock(stoneShade, [0.35, 0.28, 0.35], [0.7, 0.2, 0.25]),
    ...fronds(5, 0.9, 0.5, 0.15, 0.3),
  ])

export const cragGoat = () =>
  buildProp([
    rock(stoneShade, [1, 0.6, 0.9], [0, 0.3, 0]),
    box('#d8d0b8', [0.45, 0.42, 0.8], [0, 1.2, 0]),
    ...[[-0.16, -0.28], [0.16, -0.28], [-0.16, 0.28], [0.16, 0.28]].map(([x, z]) => box('#8a8470', [0.1, 0.4, 0.1], [x, 0.82, z])),
    box('#e8e2cc', [0.3, 0.32, 0.36], [0, 1.6, 0.48]),
    cone('#6a5a3a', 0.06, 0.4, [-0.1, 1.9, 0.38], [-0.6, 0, 0], 4),
    cone('#6a5a3a', 0.06, 0.4, [0.1, 1.9, 0.38], [-0.6, 0, 0], 4),
    cone('#d8d0b8', 0.08, 0.25, [0, 1.48, -0.48], [-0.8, 0, 0], 4),
  ])

export const smokePot = () =>
  buildProp([
    tube(clayShade, 0.52, 0.4, 0.25, [0, 0.12, 0], undefined, 9),
    tube(glaze, 0.95, 0.52, 0.8, [0, 0.64, 0], undefined, 9),
    tube(glazeLight, 0.55, 0.95, 0.65, [0, 1.36, 0], undefined, 9),
    tube(amber, 0.98, 0.98, 0.12, [0, 1.02, 0], undefined, 9),
    tube(clayShade, 0.62, 0.52, 0.28, [0, 1.82, 0], undefined, 9),
    glow(tube(amber, 0.42, 0.42, 0.06, [0, 1.97, 0], undefined, 9)),
    rock(smoke, [0.3, 0.26, 0.3], [0.1, 2.4, 0]),
    rock(smoke, [0.2, 0.18, 0.2], [0.34, 2.85, 0]),
  ])
