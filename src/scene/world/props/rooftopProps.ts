import { box, buildProp, cone, gem, glow, hoop, rock, tube, type Part, type Triple } from '../parts'

const slate = '#3a4470'
const brick = '#6a4a68'
const iron = '#1e2244'
const zinc = '#7480a8'
const wood = '#7a5a50'
const blue = '#7ab8ff'
const gold = '#ffdf8a'
const pink = '#ff80d8'

const tubeLine = (hex: string, length: number, at: Triple, lean: number) => glow(box(hex, [length, 0.09, 0.06], at, [0, 0, lean]))

const neonCat = (x: number, y: number, z: number, hex: string): Part[] => [
  ...[[-0.3, 0.02, 1.57], [0.3, 0.02, 1.57]].map(([dx, dy, lean]) => tubeLine(hex, 0.45, [x + dx, y + dy, z], lean)),
  tubeLine(hex, 0.6, [x, y - 0.22, z], 0),
  tubeLine(hex, 0.34, [x - 0.18, y + 0.36, z], 0.8),
  tubeLine(hex, 0.34, [x + 0.18, y + 0.36, z], -0.8),
  glow(gem(gold, [0.07, 0.05, 0.04], [x - 0.13, y + 0.06, z])),
  glow(gem(gold, [0.07, 0.05, 0.04], [x + 0.13, y + 0.06, z])),
]

const neonStar = (x: number, y: number, z: number, hex: string, size: number) =>
  [0, 1, 2].map((index) => glow(box(hex, [size, 0.07, 0.05], [x, y, z], [0, 0, (index / 3) * Math.PI + Math.PI / 2])))

export const neonHoarding = () =>
  buildProp([
    ...[-0.9, 0.9].map((x) => box(iron, [0.18, 1.6, 0.18], [x, 0.8, 0])),
    box(slate, [1.65, 0.95, 0.5], [0, 0.9, -0.1]),
    box(iron, [2.5, 1.5, 0.2], [0, 2.1, 0]),
    box(zinc, [2.6, 0.1, 0.3], [0, 2.9, 0]),
    ...neonCat(-0.55, 2.05, 0.14, pink),
    ...neonStar(0.6, 2.25, 0.14, gold, 0.75),
    ...neonStar(0.95, 1.7, 0.14, blue, 0.35),
    box(slate, [2.3, 0.7, 2.6], [0, 0.35, 0]),
    box(zinc, [2.4, 0.1, 2.7], [0, 0.74, 0]),
    ...[-0.6, 0.6].flatMap((x) => [box(slate, [0.75, 0.7, 0.75], [x, 1.14, -0.8]), box(iron, [0.55, 0.08, 0.55], [x, 1.52, -0.8])]),
    glow(box(gold, [0.5, 0.3, 0.05], [0, 0.4, 1.32])),
  ])

export const chimneyStack = () =>
  buildProp([
    box(brick, [2.1, 1.5, 1.8], [0, 0.75, 0]),
    box(zinc, [2.3, 0.18, 2], [0, 1.58, 0]),
    ...[-0.6, 0, 0.6].flatMap((x, index) => [tube('#a88068', 0.22, 0.28, 0.8 + index * 0.15, [x, 2.05 + index * 0.07, 0]), tube(iron, 0.27, 0.27, 0.12, [x, 2.48 + index * 0.15, 0])]),
    glow(box(gold, [0.4, 0.5, 0.05], [-0.45, 0.8, 0.92])),
    glow(box(blue, [0.4, 0.5, 0.05], [0.45, 0.8, 0.92])),
  ])

export const skylight = () =>
  buildProp([
    box(slate, [2.4, 0.4, 2.4], [0, 0.2, 0]),
    cone('#4a6aa0', 1.6, 1.3, [0, 1.05, 0], [0, Math.PI / 4, 0], 4),
    ...[0, 1].flatMap((index) => [glow(box(gold, [0.1, 1.55, 0.1], [index ? -0.56 : 0.56, 1.05, 0.56], [-0.72, index ? 0.79 : -0.79, 0]))]),
    glow(gem(gold, [0.14, 0.2, 0.14], [0, 1.85, 0])),
    box(iron, [2.5, 0.1, 2.5], [0, 0.42, 0]),
  ])

export const ventCowl = () =>
  buildProp([
    box(slate, [0.95, 0.3, 0.95], [0, 0.15, 0]),
    tube(zinc, 0.3, 0.34, 0.9, [0, 0.75, 0], undefined, 8),
    tube(zinc, 0.34, 0.3, 0.55, [0, 1.32, 0.18], [0.9, 0, 0], 8),
    tube(iron, 0.28, 0.28, 0.05, [0, 1.49, 0.4], [0.9, 0, 0], 8),
    glow(box(blue, [0.66, 0.08, 0.04], [0, 0.9, 0.34])),
  ])

export const deckChair = () =>
  buildProp([
    box(pink, [0.9, 0.08, 0.85], [0, 0.45, 0.1], [0.25, 0, 0]),
    box(pink, [0.9, 0.95, 0.08], [0, 0.85, -0.45], [-0.45, 0, 0]),
    ...[-0.5, 0.5].flatMap((x) => [box(wood, [0.08, 0.08, 1.25], [x, 0.3, 0], [0.6, 0, 0]), box(wood, [0.08, 0.08, 1.1], [x, 0.3, 0], [-0.55, 0, 0])]),
    glow(gem(gold, [0.12, 0.18, 0.12], [0.65, 0.9, 0.2])),
    box(iron, [0.06, 0.75, 0.06], [0.65, 0.38, 0.2]),
  ])

export const parapet = () =>
  buildProp([
    box(brick, [2.35, 1.5, 0.8], [0, 0.75, 0]),
    box(zinc, [2.45, 0.16, 0.9], [0, 1.56, 0]),
    ...[-0.75, 0, 0.75].flatMap((x, index) => [glow(box(index === 1 ? blue : gold, [0.38, 0.55, 0.05], [x, 0.75, 0.42])), box(iron, [0.04, 0.55, 0.03], [x, 0.75, 0.46])]),
    ...[-1.05, -0.35, 0.35, 1.05].map((x) => box(iron, [0.06, 0.42, 0.06], [x, 1.85, 0.3])),
    box(iron, [2.3, 0.07, 0.07], [0, 2.05, 0.3]),
  ])

export const roofTank = () =>
  buildProp([
    ...[-0.6, 0.6].flatMap((x) => [-0.6, 0.6].map((z) => box(iron, [0.12, 1.4, 0.12], [x, 0.7, z]))),
    tube(wood, 0.95, 0.95, 1.4, [0, 2.05, 0], undefined, 9),
    ...[1.6, 2.5].map((y) => tube(iron, 0.99, 0.99, 0.1, [0, y, 0], undefined, 9)),
    cone(slate, 1.15, 0.7, [0, 3.1, 0], undefined, 9),
    glow(gem(blue, [0.1, 0.16, 0.1], [0, 3.55, 0])),
  ])

export const roofCat = () =>
  buildProp([
    box(slate, [2, 0.6, 1.8], [0, 0.3, 0]),
    box(iron, [1.3, 1.2, 0.15], [0, 1.25, 0]),
    ...neonCat(0, 1.2, 0.12, blue),
    ...neonStar(0.95, 1.9, 0.1, gold, 0.4),
  ])

export const roofTar = () =>
  buildProp([
    box(zinc, [0.7, 0.07, 0.5], [-0.2, 0.04, 0], [0, 0.3, 0]),
    ...[-0.4, -0.2, 0].map((x) => box(iron, [0.07, 0.03, 0.42], [x, 0.09, 0], [0, 0.3, 0])),
    rock(zinc, [0.1, 0.06, 0.1], [0.5, 0.05, 0.25]),
    rock(brick, [0.14, 0.07, 0.1], [0.4, 0.05, -0.3]),
  ])

export const neonSign = () =>
  buildProp([
    tube(iron, 0.55, 0.7, 0.16, [0, 0.08, 0], undefined, 8),
    glow(tube(pink, 0.09, 0.09, 0.95, [0, 0.65, 0], undefined, 5)),
    glow(tube(pink, 0.4, 0.4, 0.08, [0, 0.2, 0], undefined, 8)),
    ...[-1, 1].flatMap((side) => [
      glow(box(pink, [0.14, 1.45, 0.14], [side * 0.5, 1.7, 0], [0, 0, side * -0.72])),
      glow(box(pink, [0.1, 1.45, 0.1], [0, 1.7, side * 0.45], [side * 0.68, 0, 0])),
    ]),
    glow(hoop(gold, 0.98, 0.08, Math.PI * 2, [0, 2.24, 0], [Math.PI / 2, 0, 0])),
    glow(gem('#8affd8', [0.55, 0.4, 0.55], [0, 1.85, 0])),
    glow(box(gold, [0.07, 1.3, 0.07], [0.45, 2.5, 0], [0, 0, -0.55])),
    glow(gem('#ffb04a', [0.24, 0.24, 0.24], [0.82, 3.05, 0])),
    ...neonStar(-0.6, 2.85, 0, blue, 0.5),
  ])
