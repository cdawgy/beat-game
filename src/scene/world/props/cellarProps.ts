import { box, buildProp, cone, dome, gem, glow, hoop, rock, tube, type Part, type Triple } from '../parts'

const brick = '#33509a'
const brickLight = '#4464b0'
const mortar = '#20306a'
const wood = '#6a4050'
const iron = '#141c38'
const brass = '#c89848'
const candle = '#ffe0a0'
const blue = '#5a9cff'
const haze = '#8a9ac8'
const oakWine = '#54304a'

const candleAt = ([x, y, z]: Triple): Part[] => [
  tube('#e8dcc0', 0.07, 0.07, 0.26, [x, y + 0.13, z], undefined, 5),
  glow(gem(candle, [0.07, 0.15, 0.07], [x, y + 0.4, z])),
]

const bricks = (width: number, z: number): Part[] =>
  [0, 1, 2, 3].flatMap((row) => [-1, 0, 1].map((column) => box(brickLight, [width * 0.26, 0.2, 0.05], [column * width * 0.31 + (row % 2) * 0.16 - 0.08, 0.25 + row * 0.36, z])))

export const vaultPier = () =>
  buildProp([
    box(mortar, [2.2, 0.35, 2.2], [0, 0.18, 0]),
    box(brick, [1.7, 2.3, 1.7], [0, 1.45, 0]),
    ...bricks(1.6, 0.87),
    box(brickLight, [2.2, 0.3, 2.2], [0, 2.7, 0]),
    ...[-1, 1].map((side) => box(brick, [1, 0.42, 1.2], [side * 1.05, 3.15, 0], [0, 0, side * -0.55])),
    box(brickLight, [0.9, 0.36, 1.2], [0, 2.98, 0]),
    glow(box(candle, [0.26, 0.38, 0.08], [0, 1.9, 0.95])),
    box(iron, [0.4, 0.07, 0.3], [0, 1.66, 0.98]),
  ])

const rack = () =>
  buildProp([
    box(wood, [2.4, 2.1, 1.2], [0, 1.05, 0]),
    box(iron, [2.15, 1.75, 0.08], [0, 1.1, 0.6]),
    box(oakWine, [2.3, 1.1, 1.4], [0, 0.55, -0.85]),
    box(brass, [2.4, 0.1, 1.45], [0, 1.14, -0.85]),
    ...[-0.7, 0, 0.7].map((x) => tube('#3a7868', 0.2, 0.24, 0.6, [x, 1.48, -0.9], undefined, 6)),
    ...[0, 1, 2].flatMap((row) => [0, 1, 2, 3].map((column) => {
      const lit = (row + column) % 3 === 0
      const bottle = tube(lit ? blue : '#3a7868', 0.17, 0.17, 0.24, [(column - 1.5) * 0.5, 0.55 + row * 0.55, 0.67], [Math.PI / 2, 0, 0], 6)
      return lit ? glow(bottle) : bottle
    })),
    box(brass, [2.5, 0.12, 1.3], [0, 2.16, 0]),
    ...[-0.7, 0, 0.7].map((x) => box(oakWine, [0.55, 0.55, 0.1], [x, 0.55, -1.58])),
    ...candleAt([-0.7, 2.2, 0]),
    ...candleAt([0.6, 2.2, 0.1]),
  ])

export const bottleRack = () => {
  const prop = rack()
  prop.solid?.translate(0, 0, 0.4)
  prop.glow?.translate(0, 0, 0.4)
  return prop
}

export const barStool = () =>
  buildProp([
    tube(iron, 0.45, 0.55, 0.1, [0, 0.05, 0], undefined, 8),
    tube(brass, 0.08, 0.08, 1.1, [0, 0.62, 0]),
    hoop(brass, 0.3, 0.04, Math.PI * 2, [0, 0.45, 0], [Math.PI / 2, 0, 0]),
    tube('#4a6ac0', 0.48, 0.42, 0.24, [0, 1.3, 0], undefined, 9),
    tube(brick, 0.5, 0.5, 0.05, [0, 1.19, 0], undefined, 9),
  ])

export const microphone = () =>
  buildProp([
    tube(iron, 0.5, 0.6, 0.14, [0, 0.07, 0], undefined, 8),
    tube(brass, 0.05, 0.05, 1.7, [0, 0.99, 0], undefined, 5),
    rock('#b8c0d8', [0.24, 0.32, 0.2], [0, 2.05, 0]),
    ...[1.95, 2.15].map((y) => tube(iron, 0.25, 0.25, 0.04, [0, y, 0], undefined, 8)),
    glow(gem(blue, [0.09, 0.09, 0.09], [0, 1.6, 0.08])),
    box(wood, [0.8, 0.6, 0.55], [0.3, 0.3, 0.2]),
    glow(box(candle, [0.45, 0.14, 0.03], [0.3, 0.34, 0.49])),
  ])

export const archWall = () =>
  buildProp([
    box(brick, [2.35, 1.4, 0.8], [0, 0.7, 0]),
    ...[-2, -1, 0, 1, 2].map((step) => box(step % 2 ? brickLight : brick, [0.55, 0.3, 0.86], [step * 0.48, 1.95 - step * step * 0.11, 0], [0, 0, step * -0.24])),
    box(mortar, [1.3, 1.3, 0.06], [0, 0.65, 0.42]),
    glow(box(blue, [0.85, 0.95, 0.05], [0, 0.62, 0.45])),
    box(iron, [0.07, 0.95, 0.04], [0, 0.62, 0.49]),
    box(iron, [0.85, 0.07, 0.04], [0, 0.72, 0.49]),
    ...[-0.92, 0.92].flatMap((x) => [box(brickLight, [0.32, 0.18, 0.05], [x, 0.4, 0.42]), box(brickLight, [0.32, 0.18, 0.05], [x + 0.06, 1, 0.42])]),
  ])

export const vaultRoof = () =>
  buildProp([
    box(brick, [2.1, 0.5, 2], [0, 0.25, 0]),
    ...[-1, 1].map((side) => box(brickLight, [1.2, 0.3, 2], [side * 0.55, 0.85, 0], [0, 0, side * -0.5])),
    box(mortar, [0.5, 0.3, 2.1], [0, 1.15, 0]),
    ...[-0.6, 0.6].map((z) => box(mortar, [2.2, 0.14, 0.2], [0, 0.55, z])),
    glow(gem(blue, [0.16, 0.24, 0.16], [0, 1.5, 0])),
  ])

export const smokeCurl = () =>
  buildProp([
    box(brick, [1.6, 0.7, 1.6], [0, 0.35, 0]),
    ...[[0, 1.15, 0, 0.42], [0.4, 1.6, -0.15, 0.3], [0.15, 2.05, -0.3, 0.22]].map(([x, y, z, size]) => rock(haze, [size, size * 0.7, size], [x, y, z])),
    dome(brass, 0.3, 0.6, [-0.4, 0.7, 0.3]),
  ])

export const bottlesDown = () =>
  buildProp([
    tube('#3a7868', 0.11, 0.11, 0.5, [-0.2, 0.11, 0], [0, 0.5, Math.PI / 2], 6),
    tube('#3a7868', 0.05, 0.05, 0.22, [0.11, 0.11, -0.18], [0, 0.5, Math.PI / 2], 5),
    box('#c8c0a8', [0.3, 0.02, 0.4], [0.35, 0.02, 0.25], [0, -0.6, 0]),
    tube(brass, 0.12, 0.12, 0.05, [0.3, 0.04, -0.3], undefined, 7),
  ])

const cloth = '#8a2c62'
const clothDark = '#661e4c'

export const candleTable = () =>
  buildProp([
    box(iron, [0.9, 0.12, 0.9], [0, 0.06, 0], [0, 0.4, 0]),
    tube(brass, 0.1, 0.14, 0.95, [0, 0.55, 0]),
    box(cloth, [1.45, 0.16, 1.45], [0, 1.1, 0], [0, 0.4, 0]),
    ...[0, 1, 2, 3].map((side) => {
      const turn = (side * Math.PI) / 2 + 0.4
      return cone(clothDark, 0.55, 0.8, [Math.sin(turn) * 0.66, 0.74, Math.cos(turn) * 0.66], [Math.PI, turn, 0], 3)
    }),
    tube(brass, 0.07, 0.12, 1, [0, 1.65, 0], undefined, 6),
    hoop(brass, 0.55, 0.06, Math.PI, [0, 2.2, 0], [0, 0, Math.PI]),
    ...candleAt([0, 2.15, 0]),
    ...candleAt([-0.55, 2.2, 0]),
    ...candleAt([0.55, 2.2, 0]),
    ...[-0.55, 0, 0.55].map((x) => glow(gem(candle, [0.13, 0.28, 0.13], [x, x ? 2.66 : 2.61, 0]))),
    tube('#3a7868', 0.12, 0.14, 0.55, [-0.35, 1.45, 0.4], undefined, 7),
    glow(tube('#a0e8ff', 0.12, 0.07, 0.24, [0.4, 1.32, 0.35], undefined, 6)),
  ])
