import { box, buildProp, cone, gem, glow, rock, tube, type Part, type Triple } from '../parts'

const wine = '#4a2c68'
const violet = '#6a3c88'
const ink = '#1c1430'
const gold = '#d8a840'
const lit = '#ffd76a'
const pink = '#ff86d0'
const ivory = '#d8d0c0'
const baize = '#2a6a58'

const pip = (x: number, y: number, z: number, hex: string, size = 0.16) => glow(gem(hex, [size, size * 1.3, 0.04], [x, y, z]))

export const showFront = () =>
  buildProp([
    box(wine, [2.6, 1.5, 2.4], [0, 0.75, -0.1]),
    box(ink, [2.2, 0.85, 0.08], [0, 0.85, 1.12]),
    glow(box(lit, [1.95, 0.55, 0.04], [0, 0.82, 1.16])),
    ...[-0.6, 0, 0.55].map((x, index) => cone(ink, 0.2, 0.45 + (index % 2) * 0.12, [x, 0.8, 1.22], undefined, 4)),
    ...[-3, -2, -1, 0, 1, 2, 3].map((step) => box(step % 2 ? ivory : '#c05898', [0.44, 0.1, 1.15], [step * 0.42, 1.62, 1.15], [0.42, 0, 0])),
    box(gold, [2.85, 0.14, 2.6], [0, 1.92, -0.2]),
    box(violet, [1.9, 0.28, 1.4], [0, 2.13, -0.55]),
    box(ink, [0.14, 0.5, 0.14], [0, 2.5, -0.55]),
    glow(gem(pink, [0.62, 0.55, 0.14], [0, 2.95, -0.55])),
    glow(gem(pink, [0.14, 0.28, 0.12], [0, 2.45, -0.45])),
  ])

const playingCard = (at: Triple, lean: Triple, hex: string): Part[] => [
  box(ivory, [1.1, 1.6, 0.08], at, lean),
  glow(gem(hex, [0.2, 0.28, 0.07], at, lean)),
]

export const cardTower = () =>
  buildProp([
    ...[-0.85, 0.15].flatMap((x, index) => [...playingCard([x, 0.75, 0.2], [0, 0, -0.33], index ? pink : lit), ...playingCard([x + 0.55, 0.75, -0.2], [0, 0, 0.33], index ? lit : pink)]),
    box(ivory, [1.7, 0.08, 1.2], [0, 1.55, 0]),
    ...playingCard([-0.28, 2.3, 0.1], [0, 0, -0.33], lit),
    ...playingCard([0.28, 2.3, -0.1], [0, 0, 0.33], pink),
  ])

export const cardStair = () =>
  buildProp([0, 1, 2, 3].flatMap((step) => [
    box(step % 2 ? violet : wine, [0.62, 0.45 + step * 0.45, 1.9], [-0.95 + step * 0.63, (0.45 + step * 0.45) / 2, 0]),
    box(ivory, [0.66, 0.1, 2], [-0.95 + step * 0.63, 0.5 + step * 0.45, 0]),
    pip(-0.95 + step * 0.63, 0.25 + step * 0.22, 0.98, step % 2 ? lit : pink, 0.13),
  ]))

export const armchair = () =>
  buildProp([
    box(ink, [1.15, 0.18, 1.05], [0, 0.12, 0]),
    box('#a83c78', [1, 0.35, 0.85], [0, 0.42, 0.08]),
    box('#8a2c64', [1.15, 1.05, 0.3], [0, 0.95, -0.42], [-0.12, 0, 0]),
    ...[-0.57, 0.57].flatMap((x) => [box('#8a2c64', [0.24, 0.5, 0.95], [x, 0.6, 0.02]), rock(gold, [0.14, 0.14, 0.14], [x, 0.9, 0.48])]),
    ...[-0.25, 0.25].map((x) => glow(gem(lit, [0.07, 0.07, 0.05], [x, 1.2, -0.24]))),
  ])

export const ropePost = () =>
  buildProp([
    tube(gold, 0.42, 0.5, 0.16, [0, 0.08, 0], undefined, 8),
    tube(gold, 0.09, 0.09, 1.3, [0, 0.8, 0]),
    glow(gem(lit, [0.19, 0.19, 0.19], [0, 1.62, 0])),
    ...[-1, 1].flatMap((side) => [box('#8a3c90', [0.45, 0.12, 0.12], [side * 0.25, 1.15, 0], [0, 0, side * -0.45]), box('#8a3c90', [0.25, 0.12, 0.12], [side * 0.55, 1, 0])]),
  ])

export const baizeFront = () =>
  buildProp([
    box(wine, [2.35, 1.7, 0.8], [0, 0.85, 0]),
    box(gold, [2.4, 0.12, 0.88], [0, 1.76, 0]),
    box(baize, [2, 1.1, 0.06], [0, 0.75, 0.42]),
    ...[-0.62, 0.62].flatMap((x) => [glow(box(lit, [0.42, 0.6, 0.05], [x, 0.95, 0.46])), box(ink, [0.05, 0.6, 0.04], [x, 0.95, 0.5])]),
    pip(0, 1.05, 0.48, pink, 0.2),
    ...[-0.9, -0.45, 0, 0.45, 0.9].map((x) => glow(gem(lit, [0.08, 0.08, 0.08], [x, 1.62, 0.48]))),
    box(ink, [0.5, 0.8, 0.05], [0, 0.4, 0.45]),
  ])

export const deckRoof = () =>
  buildProp([
    box(baize, [2.1, 0.5, 1.9], [0, 0.25, 0]),
    ...[0, 1, 2].map((index) => box(ivory, [1.6, 0.14, 1.2], [0, 0.6 + index * 0.2, 0], [0, index * 0.4 - 0.3, 0])),
    glow(gem(pink, [0.34, 0.06, 0.34], [0, 1.14, 0])),
    ...[-1, 1].map((side) => cone(violet, 0.3, 0.9, [side * 0.8, 0.95, -0.6], undefined, 4)),
    ...[-1, 1].map((side) => glow(gem(lit, [0.12, 0.16, 0.12], [side * 0.8, 1.55, -0.6]))),
  ])

export const neonSuit = () =>
  buildProp([
    tube(ink, 0.3, 0.45, 0.4, [0, 0.2, 0]),
    tube(gold, 0.08, 0.08, 1.8, [0, 1.3, 0]),
    box(ink, [1.3, 1.3, 0.16], [0, 2.6, 0], [0, 0, Math.PI / 4]),
    glow(gem(pink, [0.46, 0.66, 0.14], [0, 2.6, 0.1])),
    ...[-1, 1].map((side) => glow(gem(lit, [0.1, 0.1, 0.1], [side * 0.98, 2.6, 0]))),
  ])

export const strewnCards = () =>
  buildProp([
    box(ivory, [0.42, 0.03, 0.6], [-0.35, 0.03, 0], [0, 0.5, 0]),
    box(ivory, [0.42, 0.03, 0.6], [0.3, 0.05, 0.2], [0, -0.8, 0]),
    box(pink, [0.14, 0.02, 0.14], [0.3, 0.08, 0.2], [0, 0.7, 0]),
    box(gold, [0.14, 0.02, 0.14], [-0.35, 0.06, 0], [0, 1.2, 0]),
  ])

export const chipStacks = () =>
  buildProp([
    tube(ink, 0.95, 1.05, 0.18, [0, 0.09, 0], undefined, 10),
    ...[[-0.42, 0.25, 6, pink], [0.42, 0.2, 5, '#48c8b0'], [0, -0.4, 8, lit]].flatMap(([x, z, count, hex]) =>
      Array.from({ length: count as number }, (_, index) => (index % 2 ? glow : (each: Part) => each)(tube(index % 2 ? (hex as string) : '#e8e0cc', 0.36, 0.36, 0.19, [x as number, 0.28 + index * 0.2, z as number], undefined, 9)))),
    glow(gem(lit, [0.2, 0.26, 0.2], [0, 2.15, -0.4])),
  ])
