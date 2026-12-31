import { box, buildProp, cone, dome, gem, glow, hoop, rock, tube, type Part } from '../parts'

const orange = '#ff9d3c'
const aqua = '#3ff0d0'
const pink = '#e860a8'
const yellow = '#f4d040'
const blue = '#4a78d0'
const green = '#6ac050'
const cream = '#f0e4c8'
const iron = '#2e3450'
const wood = '#7a5236'

const paints = [pink, yellow, aqua, orange, blue, green]

const merlons = (width: number, y: number, z: number, first: number): Part[] =>
  [-1, 0, 1].map((step) => box(paints[(first + step + 6) % 6], [width * 0.2, 0.38, 0.45], [step * width * 0.36, y + 0.19, z]))

export const fortWall = () =>
  buildProp([
    box('#8a6ab0', [2.4, 1.3, 0.8], [0, 0.65, 0]),
    ...[-0.8, 0, 0.8].map((x, index) => box(paints[index * 2], [0.74, 0.55, 0.06], [x, 0.55 + (index % 2) * 0.35, 0.43])),
    box(cream, [2.45, 0.14, 0.9], [0, 1.37, 0]),
    ...merlons(2.4, 1.44, 0.1, 1),
    glow(box(aqua, [0.16, 0.3, 0.05], [0.4, 0.55, 0.47])),
  ])

export const fortTurret = () =>
  buildProp([
    tube('#8a6ab0', 1.4, 1.6, 0.8, [0, 0.4, 0], undefined, 8),
    tube(pink, 1.3, 1.4, 0.7, [0, 1.15, 0], undefined, 8),
    tube(yellow, 1.22, 1.3, 0.7, [0, 1.85, 0], undefined, 8),
    tube(cream, 1.5, 1.35, 0.25, [0, 2.3, 0], undefined, 8),
    ...[0, 1, 2, 3, 4, 5].map((index) => box(paints[index], [0.45, 0.4, 0.32], [Math.sin(index * 1.047) * 1.3, 2.6, Math.cos(index * 1.047) * 1.3], [0, index * 1.047, 0])),
    cone(blue, 0.95, 1.3, [0, 3.05, 0], undefined, 8),
    tube(wood, 0.05, 0.05, 0.9, [0, 4.1, 0], undefined, 5),
    box(orange, [0.8, 0.45, 0.04], [0.42, 4.3, 0]),
    glow(box(aqua, [0.35, 0.5, 0.1], [0, 1.2, 1.36])),
    glow(gem(orange, [0.12, 0.18, 0.12], [0, 4.65, 0])),
  ])

const bloom = (x: number, y: number, z: number, hex: string): Part[] => [
  dome(hex, 0.22, 0.55, [x, y, z]),
  glow(gem('#fff4a0', [0.07, 0.07, 0.07], [x, y + 0.16, z])),
]

export const flowerCannon = () =>
  buildProp([
    tube(cream, 0.72, 0.8, 0.26, [0, 0.13, 0], undefined, 8),
    box(wood, [0.8, 0.3, 1], [0, 0.41, -0.1]),
    tube(iron, 0.3, 0.4, 1.5, [0, 0.86, 0.15], [1.15, 0, 0], 8),
    tube(orange, 0.38, 0.38, 0.16, [0, 1.12, 0.73], [1.15, 0, 0], 8),
    tube(green, 0.05, 0.05, 0.5, [0, 1.3, 0.9], [0.8, 0, 0], 4),
    ...bloom(0, 1.52, 1.06, pink),
    ...bloom(-0.28, 1.34, 0.96, yellow),
    ...bloom(0.3, 1.36, 0.94, aqua),
    ...bloom(0.08, 1.2, 1.14, orange),
  ])

export const fortBastion = () =>
  buildProp([
    tube('#8a6ab0', 1.55, 1.7, 0.7, [0, 0.35, 0], undefined, 8),
    tube(aqua, 1.5, 1.55, 0.35, [0, 0.87, 0], undefined, 8),
    tube(cream, 1.65, 1.6, 0.16, [0, 1.12, 0], undefined, 8),
    ...[0, 1, 2, 3, 4, 5].map((index) => box(paints[index], [0.55, 0.4, 0.34], [Math.sin(index * 1.047) * 1.4, 1.38, Math.cos(index * 1.047) * 1.4], [0, index * 1.047, 0])),
    tube(iron, 0.28, 0.38, 1.3, [0, 1.6, 0.2], [1.2, 0, 0], 8),
    tube(orange, 0.36, 0.36, 0.14, [0, 1.83, 0.76], [1.2, 0, 0], 8),
    ...bloom(0, 2.0, 0.92, pink),
    ...bloom(-0.26, 1.86, 0.86, yellow),
    ...bloom(0.28, 1.88, 0.84, aqua),
    box(wood, [0.7, 0.25, 0.8], [0, 1.32, 0]),
  ])

export const flagPole = () =>
  buildProp([
    tube(wood, 0.07, 0.11, 3.4, [0, 1.7, 0]),
    box(pink, [1.2, 0.3, 0.05], [0.62, 3.15, 0]),
    box(yellow, [1, 0.3, 0.05], [0.52, 2.85, 0]),
    box(aqua, [0.8, 0.3, 0.05], [0.42, 2.55, 0]),
    glow(gem(orange, [0.12, 0.18, 0.12], [0, 3.55, 0])),
    rock('#5a5080', [0.3, 0.18, 0.3], [0, 0.1, 0]),
  ])

export const shotPile = () =>
  buildProp([
    ...[[-0.4, 0.3, 0, blue], [0.4, 0.3, 0, pink], [0, 0.3, 0.55, yellow], [0, 0.82, 0.2, aqua]].map(([x, y, z, hex]) => rock(hex as string, [0.34, 0.34, 0.34], [x as number, y as number, z as number])),
    box(wood, [1.3, 0.12, 1.1], [0, 0.06, 0.2]),
  ])

export const flowerPatch = () => buildProp([...bloom(0, 0.06, 0, pink), ...bloom(0.45, 0.04, 0.25, yellow), ...bloom(-0.3, 0.04, 0.4, orange), ...bloom(0.15, 0.04, -0.4, aqua)])

export const paintedBarrel = () =>
  buildProp([
    tube(orange, 0.8, 0.62, 0.7, [0, 0.35, 0], undefined, 10),
    tube(aqua, 0.82, 0.8, 0.6, [0, 1, 0], undefined, 10),
    tube(pink, 0.62, 0.82, 0.7, [0, 1.65, 0], undefined, 10),
    hoop(iron, 0.76, 0.06, Math.PI * 2, [0, 0.45, 0], [Math.PI / 2, 0, 0]),
    hoop(iron, 0.76, 0.06, Math.PI * 2, [0, 1.55, 0], [Math.PI / 2, 0, 0]),
    tube(yellow, 0.56, 0.56, 0.08, [0, 2.02, 0], undefined, 10),
    glow(gem('#fff4a0', [0.22, 0.14, 0.22], [0, 2.12, 0])),
  ])
