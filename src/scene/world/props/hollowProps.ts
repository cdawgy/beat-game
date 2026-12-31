import { box, buildProp, cone, gem, glow, hoop, rock, tube, type Part, type Triple } from '../parts'

const bark = '#705e6c'
const barkDark = '#4a3e52'
const barkPale = '#8c7a80'
const soot = '#17131f'
const ember = '#ff9a3c'
const mint = '#a8ffb8'
const pod = '#8a6a50'

const root = ([x, y, z]: Triple, height: number, radius: number, lean: number, turn: number): Part[] => {
  const tilt: Triple = [Math.cos(turn) * lean, 0, -Math.sin(turn) * lean]
  const reach = Math.sin(lean) * height * 0.5
  return [
    tube(bark, radius * 0.6, radius, height, [x, y + height / 2, z], tilt, 6),
    cone(barkDark, radius * 0.6, height * 0.45, [x + Math.sin(turn) * reach * 1.45, y + height * (0.5 + 0.72 * Math.cos(lean)), z + Math.cos(turn) * reach * 1.45], tilt, 6),
  ]
}

const embers = (places: Triple[], size = 0.09): Part[] => places.map((at) => glow(gem(ember, [size, size * 0.6, size], at)))

export const rootKnot = () =>
  buildProp([
    rock(barkDark, [1.75, 0.6, 1.7], [0, 0.2, 0]),
    ...root([-0.6, 0.3, 0.2], 2, 0.6, 0.35, -1.3),
    ...root([0.6, 0.3, -0.2], 2.6, 0.7, 0.3, 1.9),
    ...root([0.1, 0.3, 0.7], 1.3, 0.45, 0.45, 0.2),
    rock(barkPale, [0.75, 0.6, 0.75], [0, 1, 0]),
    ...embers([[0.2, 0.95, 0.72], [-0.5, 0.75, 0.9], [0.95, 0.7, 0.7]], 0.12),
  ])

export const hollowStump = () =>
  buildProp([
    tube(bark, 1.35, 1.7, 1.5, [0, 0.75, 0], undefined, 9),
    tube(soot, 1.05, 1.05, 0.06, [0, 1.52, 0], undefined, 9),
    hoop(barkPale, 1.22, 0.14, Math.PI * 2, [0, 1.5, 0], [Math.PI / 2, 0, 0]),
    ...[0.3, 1.9, 3.2, 4.9].map((angle, index) => cone(barkDark, 0.3, 0.8 + (index % 2) * 0.55, [Math.sin(angle) * 1.15, 1.9 + (index % 2) * 0.2, Math.cos(angle) * 1.15], undefined, 5)),
    glow(gem(ember, [0.55, 0.1, 0.55], [0, 1.56, 0])),
    glow(box(ember, [0.09, 0.8, 0.05], [0.25, 0.6, 1.55], [-0.2, 0, 0.3])),
  ])

export const rootCoil = () =>
  buildProp([
    rock(barkDark, [0.8, 0.25, 0.8], [0, 0.08, 0]),
    hoop(bark, 0.55, 0.18, Math.PI * 2, [0, 0.22, 0], [Math.PI / 2, 0, 0]),
    hoop(barkPale, 0.33, 0.15, Math.PI * 2, [0.05, 0.46, 0], [Math.PI / 2 + 0.2, 0, 0]),
    ...root([-0.1, 0.4, -0.05], 0.85, 0.2, 0.3, 2.3),
  ])

export const charStake = () =>
  buildProp([
    rock(barkDark, [0.8, 0.28, 0.75], [0, 0.08, 0]),
    ...root([-0.2, 0.1, 0], 1.4, 0.3, 0.12, -1.5),
    ...root([0.3, 0.1, 0.2], 0.9, 0.24, 0.3, 1.2),
    ...embers([[-0.2, 1.05, 0.27], [0.35, 0.6, 0.45]], 0.09),
  ])

export const emberCrack = () =>
  buildProp([
    glow(box(ember, [0.7, 0.02, 0.07], [0, 0.015, 0], [0, 0.4, 0])),
    glow(box(ember, [0.35, 0.02, 0.05], [0.38, 0.015, -0.3], [0, -0.7, 0])),
    rock(barkDark, [0.14, 0.09, 0.14], [-0.3, 0.05, 0.25]),
  ])

export const barkChips = () =>
  buildProp([
    box(bark, [0.5, 0.1, 0.22], [0, 0.07, 0], [0.1, 0.7, 0.1]),
    box(barkPale, [0.32, 0.08, 0.16], [0.35, 0.05, 0.35], [0, -0.5, -0.15]),
    cone(barkDark, 0.09, 0.4, [-0.3, 0.16, -0.2], [0, 0, 0.5], 4),
  ])

export const barkWall = () =>
  buildProp([
    box(barkDark, [2.3, 1.3, 0.9], [0, 0.65, 0]),
    ...[-0.9, -0.3, 0.3, 0.9].map((x, index) => tube(bark, 0.2, 0.32, 1.8 + (index % 2) * 0.55, [x, 0.9 + (index % 2) * 0.27, 0.35], undefined, 6)),
    ...[-0.6, 0.6].map((x, index) => glow(box(ember, [0.08, 0.7, 0.05], [x, 0.7, 0.5], [0, 0, index ? -0.25 : 0.2]))),
    tube(barkPale, 0.16, 0.16, 2.4, [0, 1.25, 0.6], [0, 0, Math.PI / 2 + 0.12], 6),
  ])

export const greatRoot = () =>
  buildProp([
    rock(barkDark, [1.6, 0.9, 1.6], [0, 0.4, 0]),
    ...root([-0.5, 0.6, 0], 3.2, 0.8, 0.45, -1.6),
    ...root([0.6, 0.6, 0.2], 2.2, 0.6, 0.5, 1.4),
    ...embers([[0.1, 1.2, 1.2], [-0.9, 1.6, 0.6]], 0.14),
  ])

export const seedPod = () =>
  buildProp([
    rock(barkDark, [1.05, 0.22, 1.05], [0, 0.05, 0]),
    tube(pod, 0.95, 0.5, 0.75, [0, 0.55, 0], undefined, 8),
    tube(pod, 0.35, 0.95, 0.9, [0, 1.37, 0], undefined, 8),
    cone(barkPale, 0.36, 0.45, [0, 2.02, 0], undefined, 8),
    ...[0, 1.26, 2.51, 3.77, 5.03].map((angle) => glow(box(mint, [0.14, 0.85, 0.05], [Math.sin(angle) * 0.83, 0.98, Math.cos(angle) * 0.83], [0, angle, 0]))),
    ...[0.6, 2.7, 4.4].map((angle) => cone(barkPale, 0.22, 0.75, [Math.sin(angle) * 0.85, 0.35, Math.cos(angle) * 0.85], [Math.cos(angle) * 0.7, 0, -Math.sin(angle) * 0.7], 4)),
  ])
