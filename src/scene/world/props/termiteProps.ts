import { ball, box, buildProp, cone, dome, gem, glow, hoop, rock, tube, type Part, type Triple } from '../parts'

const clay = '#6a6486'
const clayDark = '#46425e'
const clayPale = '#827c9c'
const hole = '#201c32'
const lamp = '#7adfff'
const violet = '#c0a0ff'

const spire = ([x, y, z]: Triple, radius: number, height: number, lit: number): Part[] => [
  tube(clay, radius * 0.6, radius, height * 0.55, [x, y + height * 0.275, z], undefined, 7),
  tube(clayPale, radius * 0.3, radius * 0.62, height * 0.3, [x, y + height * 0.69, z], undefined, 7),
  cone(clayDark, radius * 0.33, height * 0.22, [x, y + height * 0.94, z], undefined, 6),
  ...Array.from({ length: lit }, (_, index) => {
    const up = 0.18 + index * 0.17
    const out = radius * (1 - up * 0.72) + 0.02
    const turn = index % 2 ? 0.55 : -0.3
    return glow(box(index % 3 === 2 ? violet : lamp, [radius * 0.2, radius * 0.3, 0.07], [x + Math.sin(turn) * out, y + height * up, z + Math.cos(turn) * out], [0, turn, 0]))
  }),
]

export const clayTower = () =>
  buildProp([
    rock(clayDark, [1.75, 0.45, 1.75], [0, 0.1, 0]),
    ...spire([0, 0, -0.1], 1.15, 4.2, 4),
    ...spire([1, 0, 0.55], 0.65, 2.3, 2),
    ...spire([-1.05, 0, 0.45], 0.55, 1.7, 1),
  ])

export const claySpires = () =>
  buildProp([
    rock(clayDark, [1.7, 0.6, 1.7], [0, 0.2, 0]),
    ...spire([-0.6, 0, 0.3], 0.85, 2.6, 2),
    ...spire([0.7, 0, -0.3], 0.95, 3.1, 3),
    ...spire([0.45, 0, 0.9], 0.5, 1.4, 1),
  ])

export const smallMound = () =>
  buildProp([
    rock(clayDark, [0.8, 0.3, 0.8], [0, 0.1, 0]),
    ...spire([0, 0, 0], 0.6, 1.7, 1),
    ...spire([0.45, 0, 0.25], 0.3, 0.8, 0),
  ])

export const blueLantern = () =>
  buildProp([
    rock(clayDark, [0.75, 0.3, 0.75], [0, 0.1, 0]),
    tube(clayPale, 0.1, 0.18, 1.4, [0, 0.9, 0], undefined, 6),
    box(clayDark, [0.55, 0.1, 0.55], [0, 1.62, 0]),
    glow(gem(lamp, [0.24, 0.34, 0.24], [0, 2, 0])),
    cone(clay, 0.42, 0.35, [0, 2.45, 0], undefined, 6),
  ])

export const clayCrumbs = () =>
  buildProp([
    rock(clayDark, [0.35, 0.18, 0.3], [0, 0.08, 0]),
    rock(clay, [0.2, 0.14, 0.2], [0.4, 0.06, 0.25]),
    rock(clayPale, [0.12, 0.09, 0.12], [-0.35, 0.05, 0.3]),
    cone(clay, 0.14, 0.4, [-0.05, 0.3, -0.05], undefined, 5),
  ])

export const holeFleck = () =>
  buildProp([
    tube(clayDark, 0.4, 0.55, 0.14, [0, 0.05, 0], undefined, 7),
    tube(hole, 0.3, 0.3, 0.03, [0, 0.13, 0], undefined, 7),
    glow(gem(violet, [0.07, 0.04, 0.07], [0.05, 0.17, 0])),
  ])

export const laneWall = () =>
  buildProp([
    box(clay, [2.3, 1.5, 1], [0, 0.75, 0]),
    ...[-0.75, 0, 0.75].map((x, index) => dome(clayPale, 0.45 + (index % 2) * 0.1, 0.8, [x, 1.48, 0])),
    ...[-0.55, 0.55].flatMap((x) => [box(hole, [0.42, 0.55, 0.06], [x, 0.78, 0.52]), glow(box(lamp, [0.22, 0.32, 0.04], [x, 0.76, 0.56]))]),
    box(clayDark, [2.35, 0.14, 1.1], [0, 1.3, 0]),
  ])

export const farTower = () =>
  buildProp([
    rock(clayDark, [1.3, 0.8, 1.3], [0, 0.3, 0]),
    ...spire([0, 0.3, 0], 1.05, 4.6, 5),
  ])

const nestClay = '#b4703c'
const nestDark = '#7c4a2c'

export const clayNest = () =>
  buildProp([
    ...[0.2, 1.3, 2.4].map((turn) => tube('#c8a878', 0.08, 0.08, 2, [0, 0.12, 0], [0, turn, Math.PI / 2], 5)),
    ball(nestClay, [1, 0.92, 1], [0, 1.05, 0]),
    ...[0.62, 1.45].map((y) => hoop(nestDark, y > 1 ? 0.88 : 0.9, 0.09, Math.PI * 2, [0, y, 0], [Math.PI / 2, 0, 0])),
    hoop('#e8c088', 0.46, 0.12, Math.PI * 2, [0, 1.3, 0.82], [-0.45, 0, 0]),
    tube(hole, 0.4, 0.4, 0.08, [0, 1.3, 0.82], [Math.PI / 2 - 0.45, 0, 0], 8),
    glow(gem('#ffd890', [0.24, 0.24, 0.14], [0, 1.3, 0.87])),
    cone(nestDark, 0.3, 0.45, [0, 2.1, 0], undefined, 5),
    ...[[-0.85, 0.3], [0.9, 0.2], [0.55, 0.75]].map(([x, z]) => glow(gem('#fff0c8', [0.18, 0.26, 0.18], [x, 0.3, z]))),
  ])
