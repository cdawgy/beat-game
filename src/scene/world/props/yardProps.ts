import { ball, box, buildProp, cone, gem, glow, hoop, rock, tube, type Part, type Triple } from '../parts'

const oak = '#8a5a3a'
const oakDark = '#6a4432'
const brick = '#6a4440'
const iron = '#383450'
const steel = '#687090'
const orange = '#ff9a4a'
const blue = '#8fd0ff'
const steam = '#b8c0d8'

const cask = ([x, y, z]: Triple): Part[] => [
  tube(oak, 0.48, 0.48, 2.5, [x, y, z], [Math.PI / 2, 0, 0], 8),
  ...[-0.95, 0, 0.95].map((offset) => tube(iron, 0.52, 0.52, 0.12, [x, y, z + offset], [Math.PI / 2, 0, 0], 8)),
  tube(oakDark, 0.34, 0.34, 0.06, [x, y, z + 1.27], [Math.PI / 2, 0, 0], 8),
]

export const caskRack = () =>
  buildProp([
    ...cask([-0.55, 0.52, 0]),
    ...cask([0.55, 0.52, 0]),
    ...cask([0, 1.42, 0]),
    box(iron, [2.4, 0.14, 0.2], [0, 0.07, 1.05]),
    box(iron, [2.4, 0.14, 0.2], [0, 0.07, -1.05]),
    glow(gem(orange, [0.12, 0.12, 0.05], [0, 1.42, 1.33])),
  ])

export const dockCrane = () =>
  buildProp([
    box(brick, [2.4, 0.6, 2.6], [0, 0.3, 0]),
    box(oakDark, [0.85, 0.75, 0.85], [-0.55, 0.97, 0.85], [0, 0.3, 0]),
    box(oak, [0.7, 0.6, 0.7], [0.65, 0.9, -0.85], [0, -0.4, 0]),
    ...[-0.5, 0.5].flatMap((x) => [-0.5, 0.5].map((z) => box(steel, [0.16, 3, 0.16], [x * 0.9, 2.1, z * 0.9]))),
    box(oak, [1.1, 1.3, 1.1], [0, 1.25, 0]),
    ...[1.1, 2.1, 3.1].map((y) => box(iron, [1.15, 0.12, 1.15], [0, y, 0])),
    box('#a8603c', [1.3, 0.8, 1], [0, 4, 0]),
    glow(box(orange, [0.5, 0.35, 0.05], [0, 4, 0.53])),
    box(orange, [2.8, 0.2, 0.2], [1.2, 4.55, 0]),
    box(iron, [0.06, 1.5, 0.06], [2.4, 3.75, 0]),
    box(oak, [0.55, 0.5, 0.55], [2.4, 2.8, 0]),
    glow(gem(blue, [0.13, 0.13, 0.13], [0, 4.85, 0])),
  ])

export const steamValve = () =>
  buildProp([
    box(brick, [0.95, 0.4, 0.95], [0, 0.2, 0]),
    tube(steel, 0.26, 0.26, 1.1, [0, 0.9, 0], undefined, 8),
    tube(iron, 0.34, 0.34, 0.16, [0, 1.45, 0], undefined, 8),
    hoop(orange, 0.3, 0.06, Math.PI * 2, [0, 0.95, 0.34]),
    box(orange, [0.55, 0.06, 0.04], [0, 0.95, 0.34]),
    rock(steam, [0.3, 0.24, 0.3], [0.05, 1.85, 0]),
    rock(steam, [0.22, 0.18, 0.22], [0.3, 2.2, -0.1]),
  ])

export const mooringPost = () =>
  buildProp([
    tube(iron, 0.34, 0.45, 0.75, [-0.2, 0.38, 0], undefined, 8),
    tube(steel, 0.45, 0.45, 0.16, [-0.2, 0.83, 0], undefined, 8),
    tube('#c8a878', 0.5, 0.5, 0.2, [-0.2, 0.35, 0], undefined, 8),
    tube(iron, 0.06, 0.06, 1.3, [0.5, 0.65, 0]),
    glow(box(orange, [0.28, 0.34, 0.28], [0.5, 1.48, 0])),
    cone(iron, 0.28, 0.24, [0.5, 1.77, 0], [0, Math.PI / 4, 0], 4),
  ])

export const brickStore = () =>
  buildProp([
    box(brick, [2.35, 1.8, 0.9], [0, 0.9, 0]),
    box(oakDark, [2.45, 0.16, 1], [0, 1.86, 0]),
    ...[-0.7, 0.7].flatMap((x) => [glow(box(orange, [0.45, 0.5, 0.05], [x, 1.2, 0.46])), box(iron, [0.05, 0.5, 0.04], [x, 1.2, 0.5]), box('#a08068', [0.6, 0.1, 0.12], [x, 0.9, 0.48])]),
    box(oak, [0.6, 1.2, 0.08], [0, 0.6, 0.46]),
    box(iron, [0.66, 0.08, 0.05], [0, 0.85, 0.51]),
    box(iron, [0.66, 0.08, 0.05], [0, 0.35, 0.51]),
    ...[-0.95, 0.4, 1].map((x, index) => box('#8a6058', [0.34, 0.14, 0.04], [x, 0.3 + (index % 2) * 0.25, 0.46])),
  ])

export const sawtoothRoof = () =>
  buildProp([
    box(brick, [2.1, 0.7, 1.9], [0, 0.35, 0]),
    ...[-0.6, 0.45].flatMap((x) => [box(iron, [1, 0.14, 1.9], [x, 1.02, 0], [0, 0, 0.55]), glow(box(blue, [0.05, 0.35, 1.3], [x + 0.42, 0.98, 0]))]),
    tube(brick, 0.22, 0.28, 1.3, [0.75, 1.3, -0.6]),
    tube(iron, 0.28, 0.28, 0.14, [0.75, 2, -0.6]),
    rock(steam, [0.3, 0.22, 0.3], [0.85, 2.45, -0.6]),
  ])

export const sackPile = () =>
  buildProp([
    rock('#8a7458', [0.55, 0.3, 0.4], [-0.25, 0.25, 0]),
    rock('#9a8464', [0.5, 0.28, 0.4], [0.45, 0.24, 0.15], [0, 0.6, 0]),
    rock('#8a7458', [0.45, 0.26, 0.36], [0.05, 0.62, 0.05], [0, -0.4, 0]),
    box(iron, [0.12, 0.08, 0.3], [0.05, 0.86, 0.05]),
  ])

export const yardGrit = () =>
  buildProp([
    hoop(steel, 0.3, 0.04, Math.PI * 2, [-0.3, 0.05, 0], [Math.PI / 2, 0, 0]),
    box(oak, [0.7, 0.06, 0.14], [0.3, 0.05, 0.2], [0, 0.7, 0]),
    box(oakDark, [0.5, 0.06, 0.14], [0.35, 0.05, -0.25], [0, -0.3, 0]),
  ])

export const beerBarrel = () =>
  buildProp([
    tube(oak, 0.72, 0.6, 0.75, [0, 0.4, 0], undefined, 10),
    tube(oak, 0.6, 0.72, 0.75, [0, 1.15, 0], undefined, 10),
    ...[0.18, 0.62, 0.93, 1.37].map((y) => glow(tube(y > 0.5 && y < 1 ? '#e8a848' : '#b87830', y > 0.5 && y < 1 ? 0.74 : 0.66, y > 0.5 && y < 1 ? 0.74 : 0.66, 0.11, [0, y, 0], undefined, 10))),
    tube(oakDark, 0.55, 0.55, 0.06, [0, 1.55, 0], undefined, 10),
    ...[[-0.2, 0.1], [0.2, -0.05], [0, -0.25], [0.05, 0.25]].map(([x, z]) => glow(ball('#e8e0c8', [0.24, 0.2, 0.24], [x, 1.68, z]))),
    box(steel, [0.16, 0.16, 0.4], [0, 0.6, 0.85]),
    glow(gem(orange, [0.1, 0.16, 0.1], [0, 0.8, 1])),
  ])
