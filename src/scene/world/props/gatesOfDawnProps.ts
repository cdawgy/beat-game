import { ball, box, buildProp, cone, dome, gem, glow, hoop, rock, tube, type Part, type Triple } from '../parts'

const gold = '#e0a63c'
const goldPale = '#e8b85c'
const goldDeep = '#9c6a28'
const marble = '#d4bcac'
const rose = '#c8486c'
const roseDeep = '#8c2c54'

const around = <Made>(count: number, create: (angle: number, index: number) => Made) =>
  Array.from({ length: count }, (_, index) => create((index / count) * Math.PI * 2, index))

const banner = ([x, y, z]: Triple, width: number, height: number): Part[] => [
  tube(goldDeep, 0.07, 0.07, width + 0.3, [x, y + height / 2, z], [0, 0, Math.PI / 2]),
  box(rose, [width, height, 0.08], [x, y, z]),
  box(goldPale, [width * 0.16, height * 0.9, 0.1], [x, y, z]),
  cone(roseDeep, width / 2, height * 0.3, [x, y - height * 0.65, z], [Math.PI, 0, 0], 3),
  glow(gem('#fff0b0', [width * 0.2, width * 0.2, 0.08], [x, y + height * 0.12, z + 0.07])),
]

export const openGate = () =>
  buildProp([
    box(marble, [3.6, 0.3, 1.3], [0, 0.15, 0]),
    ...[-1, 1].flatMap((side) => [
      box(marble, [0.6, 3.3, 0.7], [side * 1.35, 1.9, 0]),
      box(gold, [0.75, 0.3, 0.85], [side * 1.35, 3.55, 0]),
      box(gold, [0.14, 2.6, 1], [side * 1, 1.6, 0.65], [0, side * -0.35, 0]),
      box(goldDeep, [0.18, 0.18, 1.04], [side * 1, 2.2, 0.65], [0, side * -0.35, 0]),
      box(goldDeep, [0.18, 0.18, 1.04], [side * 1, 1, 0.65], [0, side * -0.35, 0]),
    ]),
    hoop(gold, 1.35, 0.22, Math.PI, [0, 3.6, 0]),
    glow(gem('#fff0b0', [0.3, 0.5, 0.3], [0, 5.35, 0])),
  ])

export const bannerStandard = () =>
  buildProp([
    tube(marble, 0.95, 1.15, 0.45, [0, 0.22, 0], undefined, 8),
    tube(gold, 0.14, 0.2, 4.4, [0, 2.4, 0]),
    ...banner([0, 3.05, 0.22], 1.5, 2),
    glow(gem('#fff0b0', [0.24, 0.45, 0.24], [0, 4.95, 0])),
  ])

export const sunColumn = () =>
  buildProp([
    box(goldDeep, [2.2, 0.45, 2.2], [0, 0.22, 0]),
    tube(marble, 0.7, 0.85, 2.8, [0, 1.85, 0], undefined, 8),
    tube(gold, 0.88, 0.88, 0.24, [0, 0.95, 0], undefined, 8),
    box(gold, [1.9, 0.35, 1.9], [0, 3.4, 0]),
    hoop(goldPale, 0.75, 0.14, Math.PI * 2, [0, 4.35, 0]),
    ...around(8, (angle) => cone(gold, 0.12, 0.45, [Math.cos(angle) * 1.05, 4.35 + Math.sin(angle) * 1.05, 0], [0, 0, angle - Math.PI / 2], 4)),
    glow(gem('#ffe890', [0.4, 0.4, 0.25], [0, 4.35, 0])),
  ])

export const gildedPlinth = () =>
  buildProp([
    box(marble, [1.35, 0.4, 1.35], [0, 0.2, 0]),
    box(goldPale, [1, 0.65, 1], [0, 0.72, 0]),
    box(roseDeep, [1.04, 0.3, 0.5], [0, 0.72, 0]),
    box(gold, [1.3, 0.22, 1.3], [0, 1.15, 0]),
    cone(gold, 0.45, 0.8, [0, 1.66, 0], undefined, 4),
  ])

export const rosePetals = () =>
  buildProp([
    rock('#e87890', [0.2, 0.03, 0.13], [0, 0.03, 0]),
    rock('#f4a0a8', [0.14, 0.03, 0.18], [0.42, 0.03, 0.26], [0, 0.7, 0]),
    rock(goldPale, [0.11, 0.03, 0.11], [-0.32, 0.03, -0.22]),
  ])

export const sunInlay = () =>
  buildProp([tube(goldDeep, 0.5, 0.5, 0.04, [0, 0.02, 0], undefined, 8), tube('#d8a850', 0.28, 0.28, 0.06, [0, 0.03, 0], undefined, 8)])

export const cloudRail = () =>
  buildProp(
    around(4, (angle) => {
      const x = Math.cos(angle) * 1.35
      const z = Math.sin(angle) * 1.35
      return [
        tube(marble, 0.16, 0.22, 1.1, [x, -0.25, z]),
        ball(gold, [0.2, 0.2, 0.2], [x, 0.4, z]),
        box(gold, [1.7, 0.2, 0.2], [x, -0.75, z], [0, -angle + Math.PI / 2, 0]),
      ]
    }).flat(),
  )

export const hangingBanner = () => buildProp(around(2, (angle) => banner([Math.cos(angle) * 1.5, -1.6, Math.sin(angle) * 1.5], 1.1, 2)).flat())

export const heavenGate = () =>
  buildProp([
    box(marble, [17, 1, 3.4], [0, -0.5, 0]),
    ...[-1, 1].flatMap((side) => [
      box(marble, [2.2, 10, 2.4], [side * 6.2, 5, 0]),
      box(gold, [2.7, 0.8, 2.9], [side * 6.2, 0.8, 0]),
      box(gold, [2.7, 0.8, 2.9], [side * 6.2, 10, 0]),
      cone(goldPale, 1.5, 3, [side * 6.2, 12, 0], undefined, 4),
      box(gold, [0.4, 8, 4.4], [side * 5, 4.4, 3], [0, side * -0.3, 0]),
      ...[1.6, 4.4, 7.2].map((y) => box(goldDeep, [0.55, 0.45, 4.5], [side * 5, y, 3], [0, side * -0.3, 0])),
      ...banner([side * 6.2, 6.4, 1.4], 1.6, 3.4),
    ]),
    hoop(gold, 6.2, 0.65, Math.PI, [0, 10, 0]),
    hoop(goldPale, 4.7, 0.25, Math.PI, [0, 10, 0]),
    glow(gem('#fff4c0', [1, 1.6, 0.7], [0, 17.6, 0])),
  ])

export const sunCloud = () =>
  buildProp([
    ball('#f8c890', [2.4, 1.2, 2], [0, 0, 0]),
    ball('#ffe0b0', [1.6, 1.1, 1.4], [1.8, 0.5, 0.4]),
    ball('#e8909c', [1.9, 0.9, 1.7], [-2, -0.3, -0.3]),
  ])

export const gildedVase = () =>
  buildProp([
    tube(goldDeep, 0.5, 0.62, 0.22, [0, 0.11, 0], undefined, 8),
    tube(gold, 0.24, 0.4, 0.28, [0, 0.36, 0], undefined, 8),
    tube(goldPale, 0.82, 0.3, 0.7, [0, 0.85, 0], undefined, 8),
    tube('#fff0dc', 0.76, 0.82, 0.45, [0, 1.42, 0], undefined, 8),
    tube(rose, 0.82, 0.84, 0.18, [0, 1.3, 0], undefined, 8),
    tube(gold, 0.26, 0.76, 0.42, [0, 1.85, 0], undefined, 8),
    tube(goldPale, 0.24, 0.26, 0.3, [0, 2.2, 0], undefined, 8),
    tube(gold, 0.5, 0.3, 0.16, [0, 2.42, 0], undefined, 8),
    glow(dome('#e8c878', 0.3, 0.7, [0, 2.5, 0])),
    ...[1, -1].map((side) => hoop(gold, 0.42, 0.08, Math.PI * 1.2, [side * 0.6, 1.82, 0], [0, 0, side * -1.3])),
    glow(gem('#ff90a8', [0.14, 0.14, 0.08], [0, 1.45, 0.82])),
  ])
