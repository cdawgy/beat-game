import { box, buildProp, cone, gem, glow, rock, tube, type Part, type Triple } from '../parts'

const wall = '#80607c'
const wallWarm = '#7c5460'
const trim = '#887c90'
const slate = '#2b2438'
const roof = '#57405c'
const wood = '#7a5240'
const orange = '#ff8f5a'
const blue = '#6fd8ff'
const gold = '#ffd070'
const green = '#5c8a48'
const melon = '#4c7c60'
const plum = '#8858a0'

const door = ([x, y, z]: Triple, hex: string): Part[] => [
  box(trim, [0.7, 1.05, 0.08], [x, y, z]),
  box(hex, [0.52, 0.9, 0.08], [x, y - 0.05, z + 0.03]),
  glow(box(gold, [0.08, 0.08, 0.04], [x + 0.14, y - 0.05, z + 0.09])),
]

const window = ([x, y, z]: Triple, hex = gold): Part[] => [box(slate, [0.5, 0.56, 0.06], [x, y, z]), glow(box(hex, [0.34, 0.4, 0.04], [x, y, z + 0.03])), box(slate, [0.05, 0.4, 0.02], [x, y, z + 0.06])]

const awning = ([x, y, z]: Triple, width: number, a: string, b: string): Part[] =>
  [-2, -1, 0, 1, 2].map((step) => box(step % 2 ? b : a, [width / 5, 0.08, 0.7], [x + (step * width) / 5, y, z], [0.45, 0, 0]))

export const paintedHouse = () =>
  buildProp([
    box(wall, [2.5, 2.3, 2.3], [0, 1.15, 0]),
    ...[-1, 1].map((side) => box(roof, [1.45, 0.16, 2.6], [side * 0.65, 2.66, 0], [0, 0, side * -0.5])),
    box(slate, [0.25, 0.2, 2.65], [0, 3, 0]),
    ...door([-0.65, 0.55, 1.16], '#3f7c90'),
    ...window([0.55, 0.85, 1.17]),
    ...window([-0.5, 1.82, 1.17], blue),
    ...window([0.55, 1.82, 1.17]),
    ...awning([0.55, 1.35, 1.4], 1.1, '#c86c50', trim),
    box(wallWarm, [0.4, 0.8, 0.4], [0.8, 2.9, -0.6]),
  ])

const heap = ([x, y, z]: Triple, hex: string, size: number): Part[] =>
  [[0, 0, 0], [size * 1.7, 0, 0.05], [-size * 1.7, 0, -0.05], [size * 0.9, size * 1.4, 0], [-size * 0.9, size * 1.4, 0], [0, size * 2.6, 0]].map(([dx, dy, dz]) => rock(hex, [size, size, size], [x + dx, y + dy, z + dz]))

export const fruitStall = () =>
  buildProp([
    box(wood, [2.5, 0.8, 1.5], [0, 0.4, 0.4]),
    box(slate, [2.5, 1.1, 0.8], [0, 0.55, -0.9]),
    box(wood, [2.55, 0.1, 0.85], [0, 1.14, -0.9]),
    ...heap([-0.65, 1, 0.55], '#d88038', 0.2),
    ...heap([0.65, 1, 0.55], melon, 0.2),
    ...heap([0, 1.3, -0.85], plum, 0.18).slice(0, 5),
    ...[-1.2, 1.2].map((x) => box(wood, [0.1, 2.3, 0.1], [x, 1.15, -0.95])),
    box(wood, [2.6, 0.14, 0.2], [0, 2.3, -0.95]),
    ...[-0.8, -0.3, 0.3, 0.8].flatMap((x, index) => [0, 1].map((step) => cone(index % 2 ? '#d88038' : green, 0.13, 0.3, [x, 2.05 - step * 0.26, -0.9], [Math.PI, step, 0], 5))),
    glow(gem(gold, [0.12, 0.18, 0.12], [-1.05, 1.95, -0.4])),
    glow(gem(orange, [0.12, 0.18, 0.12], [1.05, 1.95, -0.4])),
  ])

export const fruitPile = () =>
  buildProp([
    tube(slate, 0.75, 0.6, 0.22, [0, 0.11, 0], undefined, 8),
    ...heap([0, 0.42, 0.25], melon, 0.2),
    ...heap([0, 0.42, -0.2], plum, 0.18),
    glow(gem(gold, [0.06, 0.1, 0.06], [0.45, 0.6, 0.4])),
  ])

export const streetLamp = () =>
  buildProp([
    tube(slate, 0.45, 0.6, 0.35, [0, 0.18, 0], undefined, 8),
    tube(slate, 0.08, 0.1, 2, [0, 1.3, 0], undefined, 6),
    box(slate, [0.8, 0.07, 0.07], [0.3, 2.3, 0]),
    glow(box(orange, [0.3, 0.38, 0.3], [0.62, 2.02, 0])),
    cone(roof, 0.3, 0.22, [0.62, 2.32, 0], [0, Math.PI / 4, 0], 4),
    rock(green, [0.3, 0.2, 0.3], [-0.2, 0.45, 0.15]),
  ])

export const cobbles = () =>
  buildProp([
    ...[[0, 0, 0.2], [0.38, 0.18, 0.14], [-0.34, 0.22, 0.16], [0.15, -0.36, 0.12], [-0.25, -0.25, 0.1]].map(([x, z, size], index) => rock(index % 2 ? trim : wall, [size, size * 0.3, size * 0.85], [x, 0.03, z], [0, index, 0])),
    rock(orange, [0.09, 0.09, 0.09], [0.45, 0.09, -0.2]),
    box(green, [0.22, 0.02, 0.1], [-0.42, 0.03, -0.05], [0, 0.6, 0]),
  ])

export const houseFront = () =>
  buildProp([
    box(wallWarm, [2.4, 1.9, 0.9], [0, 0.95, 0]),
    box(roof, [2.55, 0.22, 1.1], [0, 2, 0]),
    ...door([-0.6, 0.55, 0.46], '#507848'),
    ...window([0.5, 1.15, 0.46], orange),
    ...awning([0.5, 1.62, 0.66], 1.1, '#3f8ca0', trim),
    box(wood, [0.65, 0.2, 0.25], [0.5, 0.75, 0.55]),
    ...[-0.18, 0.02, 0.2].map((x) => rock(green, [0.13, 0.12, 0.13], [0.5 + x, 0.92, 0.55])),
  ])

export const roofTops = () =>
  buildProp([
    box(wall, [2, 0.7, 1.8], [0, 0.35, 0]),
    ...[-1, 1].map((side) => box(roof, [1.2, 0.16, 2], [side * 0.52, 1.1, 0], [0, 0, side * -0.55])),
    box(slate, [0.2, 0.16, 2.05], [0, 1.45, 0]),
    ...window([-0.4, 0.4, 0.92], blue),
    box(wallWarm, [0.34, 0.8, 0.34], [0.55, 1.45, -0.4]),
    glow(box(gold, [0.2, 0.08, 0.2], [0.55, 1.9, -0.4])),
  ])

export const bellGable = () =>
  buildProp([
    box(wall, [1.7, 2.4, 1.6], [0, 1.2, 0]),
    box(trim, [1.9, 0.18, 1.8], [0, 2.45, 0]),
    ...[-0.6, 0.6].map((x) => box(wall, [0.3, 0.9, 1], [x, 2.95, 0])),
    cone(roof, 1.2, 0.9, [0, 3.85, 0], [0, Math.PI / 4, 0], 4),
    glow(cone(gold, 0.3, 0.45, [0, 2.9, 0], undefined, 8)),
    ...window([0, 1.6, 0.82]),
    ...door([0, 0.55, 0.82], '#7c5490'),
  ])

export const fruitCrates = () =>
  buildProp([
    box('#c89058', [1.35, 0.75, 1.35], [0, 0.38, 0]),
    ...[0.18, 0.58].map((y) => box(wood, [1.42, 0.12, 1.42], [0, y, 0])),
    box('#d8a868', [0.95, 0.6, 0.95], [0.1, 1.06, -0.05], [0, 0.55, 0]),
    box(wood, [1.02, 0.1, 1.02], [0.1, 1.06, -0.05], [0, 0.55, 0]),
    ...[[-0.15, 1.5, 0.1, orange], [0.3, 1.52, -0.2, '#ffd040'], [0.3, 1.5, 0.22, '#b8e858'], [-0.1, 1.55, -0.28, orange], [0.08, 1.75, 0, '#ffd040']].map(([x, y, z, hex]) => glow(rock(hex as string, [0.22, 0.22, 0.22], [x as number, y as number, z as number]))),
    glow(rock(orange, [0.18, 0.18, 0.18], [-0.82, 0.18, 0.55])),
  ])
