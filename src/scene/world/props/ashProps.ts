import { box, buildProp, cone, gem, glow, hoop, rock, tube, type Part, type Triple } from '../parts'

const pot = '#a8745a'
const potDark = '#74503f'
const potBand = '#c8ac88'
const dust = '#7a7486'
const dustPale = '#8a8494'
const stone = '#4a4458'
const bone = '#c8c0ae'
const thorn = '#4a4048'
const star = '#ffcf7a'
const starPale = '#8ff0b0'

const starAt = ([x, y, z]: Triple, size: number, hex = star): Part[] => [
  glow(gem(hex, [size * 0.35, size, size * 0.35], [x, y, z])),
  glow(gem(hex, [size, size * 0.3, size * 0.3], [x, y, z])),
]

const terracotta = [pot, potDark, potBand, stone]
const petrified = ['#5c586c', '#46424f', '#6a667a', '#2e2a38']

const jar = ([x, y, z]: Triple, size: number, lean: number, [body, neck, trim, mouth] = petrified): Part[] => [
  tube(body, 0.95 * size, 0.55 * size, 0.75 * size, [x, y + 0.38 * size, z], [lean, 0, lean * 0.6], 8),
  tube(body, 0.55 * size, 0.95 * size, 0.6 * size, [x, y + 1.02 * size, z + lean * size * 0.75], [lean, 0, lean * 0.6], 8),
  tube(trim, 0.98 * size, 0.98 * size, 0.14 * size, [x - lean * 0.3 * size, y + 0.76 * size, z + lean * size * 0.5], [lean, 0, lean * 0.6], 8),
  tube(neck, 0.62 * size, 0.48 * size, 0.3 * size, [x - lean * 0.6 * size, y + 1.42 * size, z + lean * size], [lean, 0, lean * 0.6], 8),
  tube(mouth, 0.44 * size, 0.44 * size, 0.05 * size, [x - lean * 0.7 * size, y + 1.58 * size, z + lean * size * 1.1], [lean, 0, lean * 0.6], 8),
]

export const buriedJar = () =>
  buildProp([
    rock(dust, [1.75, 0.45, 1.75], [0, 0.05, 0]),
    ...jar([0.1, -0.45, -0.1], 1.45, 0.55),
    ...jar([-1, -0.35, 0.8], 0.7, -0.6),
    ...[[0.2, 0.55, 1.1, 0.5], [0.45, 0.95, 0.95, -0.6], [0.2, 1.3, 0.75, 0.4]].map(([x, y, z, lean]) => box(petrified[3], [0.09, 0.55, 0.14], [x, y, z], [0, 0, lean])),
    rock(dustPale, [0.8, 0.35, 0.7], [0.9, 0.2, 0.8]),
  ])

export const dustHummock = () =>
  buildProp([
    rock(dust, [1.75, 0.8, 1.7], [0, 0.3, 0]),
    rock(dustPale, [1.05, 0.75, 1], [-0.3, 0.9, -0.2], [0, 0.7, 0]),
    rock(stone, [0.7, 0.9, 0.65], [0.75, 0.9, 0.2], [0.2, 0.3, -0.3]),
    ...[-0.9, -0.3, 0.3, 0.9].map((x, index) => hoop(bone, 0.55 - Math.abs(x) * 0.15, 0.07, Math.PI, [x * 0.7, 1.05 - Math.abs(x) * 0.3, 0.6 - index * 0.1], [0, Math.PI / 2, 0])),
  ])

export const potShards = () =>
  buildProp([
    rock(dust, [0.8, 0.2, 0.75], [0, 0.04, 0]),
    ...jar([-0.15, -0.3, 0], 0.55, 0.5),
    box(petrified[0], [0.4, 0.1, 0.3], [0.45, 0.16, 0.25], [0.4, 0.5, 0.2]),
    box(petrified[1], [0.3, 0.08, 0.25], [0.3, 0.13, -0.45], [-0.3, 1.2, 0]),
  ])

export const starStake = () =>
  buildProp([
    rock(stone, [0.75, 0.35, 0.75], [0, 0.15, 0]),
    tube(thorn, 0.06, 0.1, 1.7, [0, 1, 0], [0.08, 0, 0.1], 5),
    ...starAt([-0.17, 2.05, 0.14], 0.42),
    box(potBand, [0.3, 0.1, 0.3], [-0.14, 1.65, 0.12], [0.1, 0.6, 0.1]),
  ])

export const deadThorn = () =>
  buildProp([
    tube(thorn, 0.06, 0.11, 0.8, [0, 0.4, 0], [0.1, 0, 0.15], 5),
    ...[[0.35, -0.8], [-0.35, 0.9], [0.1, 1.6], [-0.2, -1.7]].map(([x, turn]) => tube(thorn, 0.02, 0.05, 0.75, [x, 0.85, x * 0.6], [Math.cos(turn) * 0.7, turn, Math.sin(turn) * 0.7], 4)),
    ...[-0.6, 0.55].map((x) => cone(thorn, 0.05, 0.3, [x, 1.1, x * 0.4], [0, 0, -x], 4)),
  ])

export const fallenStar = () =>
  buildProp([
    rock(stone, [0.3, 0.08, 0.3], [0, 0.03, 0]),
    ...starAt([0, 0.22, 0], 0.2),
    ...starAt([0.5, 0.1, 0.35], 0.09, starPale),
  ])

export const boneScatter = () =>
  buildProp([
    tube(bone, 0.06, 0.06, 0.8, [-0.2, 0.07, 0.1], [0, 0.4, Math.PI / 2], 5),
    ...[-0.56, 0.16].map((x) => rock(bone, [0.11, 0.09, 0.11], [x, 0.09, 0.1 - (x + 0.2) * 0.42])),
    rock(bone, [0.22, 0.17, 0.26], [0.35, 0.14, -0.3]),
    ...[0, 1].map((index) => hoop(bone, 0.28, 0.035, Math.PI, [0.15 + index * 0.25, 0, 0.45], [0, 1.2, 0])),
  ])

export const duneButte = () =>
  buildProp([
    tube(dust, 1.1, 1.7, 1.1, [0, 0.55, 0], undefined, 7),
    tube(stone, 1.15, 1.15, 0.3, [0.1, 1.2, 0], undefined, 7),
    tube(dust, 0.7, 1.05, 1, [0.15, 1.8, 0.1], [0, 0.5, 0], 7),
    rock(dustPale, [0.85, 0.4, 0.85], [0.15, 2.35, 0.1]),
  ])

export const slabStack = () =>
  buildProp([
    rock(stone, [1.3, 0.6, 1.2], [0, 0.35, 0]),
    rock(dust, [1.05, 0.4, 0.95], [0.15, 1.05, -0.1], [0, 0.8, 0.1]),
    rock(stone, [0.7, 0.35, 0.75], [-0.05, 1.65, 0], [0.1, 1.9, -0.1]),
    ...starAt([0.8, 1.5, 0.5], 0.12, starPale),
  ])

export const skyStars = () =>
  buildProp([
    rock(stone, [0.8, 0.5, 0.8], [0, 0.2, 0]),
    ...starAt([0, 1.5, 0], 0.3),
    ...starAt([0.6, 2.4, -0.4], 0.16, starPale),
    ...starAt([-0.7, 2, 0.5], 0.11),
  ])

export const seedJar = () =>
  buildProp([
    rock(dust, [1, 0.2, 1], [0, 0.04, 0]),
    ...jar([0, 0, 0], 1.05, 0, terracotta),
    glow(tube(star, 1.02, 1.02, 0.09, [0, 0.94, 0], undefined, 8)),
    ...[-0.34, 0.34].map((x) => hoop(potBand, 0.22, 0.05, Math.PI * 2, [x * 2, 1.28, 0])),
    ...[[0, 2.2, 0, 0], [-0.4, 1.95, 0.1, 0.55], [0.4, 2, -0.1, -0.55]].flatMap(([x, y, z, lean]) => [
      tube(potBand, 0.035, 0.05, 0.65, [x * 0.55, y - 0.25, z], [0, 0, lean], 4),
      glow(gem(star, [0.17, 0.3, 0.17], [x, y + 0.1, z], [0, 0, lean])),
    ]),
  ])
