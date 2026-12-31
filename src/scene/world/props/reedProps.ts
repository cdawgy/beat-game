import { box, buildProp, cone, dome, gem, glow, hoop, rock, tube, type Part, type Triple } from '../parts'

const reed = '#a8905c'
const reedDark = '#705c40'
const cattail = '#5a3830'
const wood = '#6c5048'
const woodDark = '#443438'
const woodPale = '#8a6c58'
const cloth = '#7c8494'
const stone = '#59606a'
const feather = '#b8c0c4'
const gold = '#ffe07a'
const aqua = '#5fe8d8'

const stalks = ([x, y, z]: Triple, height: number, spread: number, count: number): Part[] =>
  Array.from({ length: count }, (_, index) => {
    const turn = index * 2.4
    const out = spread * Math.sqrt((index + 0.5) / count)
    const at: Triple = [x + Math.sin(turn) * out, y, z + Math.cos(turn) * out]
    const tall = height * (0.72 + ((index * 7) % 10) / 30)
    const lean: Triple = [Math.cos(turn) * out * 0.22, 0, -Math.sin(turn) * out * 0.22]
    return [
      tube(index % 3 ? reed : reedDark, 0.03, 0.05, tall, [at[0], y + tall / 2, at[2]], lean, 3),
      ...(index % 3 === 0 ? [tube(cattail, 0.09, 0.09, 0.34, [at[0], y + tall, at[2]], lean, 5)] : []),
    ]
  }).flat()

export const reedStack = () =>
  buildProp([
    rock(woodDark, [1.7, 0.25, 1.7], [0, 0.08, 0]),
    ...[[-0.8, -0.5], [0.85, -0.4], [0.05, 0.75]].flatMap(([x, z]) => [
      tube(reed, 0.4, 0.75, 1.7, [x, 0.9, z], undefined, 8),
      tube(cattail, 0.56, 0.6, 0.14, [x, 1, z], undefined, 8),
      cone(reedDark, 0.55, 0.8, [x, 2.15, z], undefined, 8),
    ]),
    ...stalks([0, 0, 0], 1.6, 1.55, 9),
  ])

export const tiedBoat = () =>
  buildProp([
    rock(stone, [1.75, 0.3, 1.7], [0, 0.08, 0]),
    box(wood, [1.35, 0.5, 2.2], [0, 0.5, 0]),
    cone(wood, 0.68, 1, [0, 0.5, 1.55], [Math.PI / 2, 0, 0], 4),
    cone(wood, 0.68, 1, [0, 0.5, -1.55], [-Math.PI / 2, 0, 0], 4),
    box(woodDark, [1.02, 0.08, 2], [0, 0.77, 0]),
    ...[-0.68, 0.68].map((x) => box(woodPale, [0.12, 0.14, 2.3], [x, 0.82, 0])),
    ...[-0.65, 0.45].map((z) => box(woodPale, [1.3, 0.1, 0.24], [0, 0.88, z])),
    tube(cloth, 0.3, 0.3, 1, [0.1, 1.05, -0.1], [0, 0.5, Math.PI / 2], 7),
    tube(woodPale, 0.04, 0.04, 2.6, [-0.25, 0.98, 0.1], [Math.PI / 2, 0.3, 0], 4),
    tube(woodDark, 0.13, 0.17, 1.6, [1.15, 0.8, 1], undefined, 6),
    hoop(reed, 0.2, 0.05, Math.PI * 2, [1.15, 1.35, 1], [Math.PI / 2, 0, 0]),
    glow(gem(gold, [0.14, 0.2, 0.14], [1.15, 1.8, 1])),
  ])

export const mooringPost = () =>
  buildProp([
    rock(stone, [0.75, 0.25, 0.75], [0, 0.08, 0]),
    ...[[-0.25, 0, 1.5], [0.28, 0.2, 1.1], [0.05, -0.32, 0.8]].flatMap(([x, z, height]) => [
      tube(wood, 0.16, 0.2, height, [x, height / 2, z], undefined, 6),
      tube(woodPale, 0.18, 0.18, 0.08, [x, height + 0.02, z], undefined, 6),
      hoop(reed, 0.19, 0.05, Math.PI * 2, [x, height * 0.7, z], [Math.PI / 2, 0, 0]),
    ]),
    glow(gem(gold, [0.1, 0.15, 0.1], [-0.25, 1.72, 0])),
  ])

export const netFrame = () =>
  buildProp([
    rock(stone, [0.8, 0.14, 0.8], [0, 0.04, 0]),
    ...[-0.62, 0.62].flatMap((x) => [tube(woodDark, 0.05, 0.07, 1.7, [x, 0.8, -0.18], [0.22, 0, 0], 5), tube(woodDark, 0.05, 0.07, 1.7, [x, 0.8, 0.18], [-0.22, 0, 0], 5)]),
    tube(wood, 0.05, 0.05, 1.5, [0, 1.6, 0], [0, 0, Math.PI / 2], 5),
    ...[-0.45, -0.15, 0.15, 0.45].map((x) => box(cloth, [0.06, 1.05, 0.04], [x, 1.05, 0.04])),
    ...[0.75, 1.15].map((y) => box(cloth, [1.1, 0.05, 0.04], [0, y, 0.04])),
    ...[-0.3, 0.32].map((x) => gem(woodPale, [0.1, 0.24, 0.07], [x, 0.95, 0.1])),
  ])

export const reedClump = () => buildProp(stalks([0, 0, 0], 1.3, 0.55, 8))

export const paddle = () =>
  buildProp([
    tube(woodPale, 0.05, 0.05, 1.5, [0, 0.08, 0], [0, 0.6, Math.PI / 2], 5),
    box(wood, [0.55, 0.06, 0.26], [0.78, 0.08, -0.53], [0, 0.6, 0]),
    rock(stone, [0.18, 0.12, 0.18], [-0.3, 0.07, 0.35]),
  ])

export const heronRoost = () =>
  buildProp([
    rock(stone, [0.9, 0.55, 0.9], [0, 0.25, 0]),
    tube(wood, 0.16, 0.22, 1.6, [0, 1.3, 0], undefined, 6),
    hoop(reedDark, 0.45, 0.13, Math.PI * 2, [0, 2.15, 0], [Math.PI / 2, 0, 0]),
    rock(feather, [0.26, 0.24, 0.45], [0, 2.4, 0]),
    tube(feather, 0.05, 0.07, 0.6, [0, 2.75, 0.3], [0.45, 0, 0], 4),
    rock(feather, [0.12, 0.11, 0.14], [0, 3.05, 0.45]),
    cone(gold, 0.05, 0.45, [0, 3.02, 0.75], [Math.PI / 2 + 0.15, 0, 0], 4),
  ])

export const riverBluff = () =>
  buildProp([
    rock(stone, [1.45, 0.85, 1.35], [0, 0.45, 0]),
    rock('#737a82', [0.95, 0.55, 0.9], [0.2, 1.3, -0.1], [0, 0.8, 0]),
    ...stalks([-0.4, 1.3, 0.3], 1.1, 0.5, 6),
    glow(gem(aqua, [0.08, 0.12, 0.08], [0.95, 1.15, 0.75])),
  ])

export const reedBasket = () =>
  buildProp([
    rock(stone, [1, 0.16, 1], [0, 0.03, 0]),
    tube(reed, 1.02, 0.72, 1.05, [0, 0.62, 0], undefined, 10),
    ...[0.35, 0.72, 1.08].map((y) => hoop(reedDark, 0.73 + y * 0.28, 0.06, Math.PI * 2, [0, y, 0], [Math.PI / 2, 0, 0])),
    dome(reedDark, 1.05, 0.38, [0, 1.14, 0]),
    hoop(cattail, 0.45, 0.07, Math.PI, [0, 1.42, 0]),
    glow(gem(gold, [0.16, 0.22, 0.16], [0, 1.66, 0])),
  ])
