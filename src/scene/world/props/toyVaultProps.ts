import { box, buildProp, cone, gem, glow, tube, type Part, type Triple } from '../parts'

const blue = '#2a62e0'
const yellow = '#f4c830'
const green = '#2cb860'
const violet = '#8a48d8'
const white = '#e8ecf8'
const shadow = '#1a2040'
const screen = '#6ae8ff'

const studded = (hex: string, size: number, [x, y, z]: Triple): Part[] => [
  box(hex, [size, size, size], [x, y, z]),
  ...[-0.22, 0.22].flatMap((across) => [-0.22, 0.22].map((along) => tube(hex, size * 0.13, size * 0.13, size * 0.14, [x + across * size, y + size * 0.57, z + along * size], undefined, 8))),
]

export const blockTower = () => buildProp([...studded(blue, 1.9, [0, 0.95, 0]), ...studded(yellow, 1.45, [0.2, 2.75, 0.1]), ...studded(green, 1, [-0.1, 4.1, 0])])

export const crystalScreen = () =>
  buildProp([
    box(shadow, [2.6, 0.4, 1.2], [0, 0.2, 0]),
    box(violet, [2.4, 2.6, 0.5], [0, 1.7, 0]),
    glow(box('#123c5c', [1.9, 1.9, 0.1], [0, 1.8, 0.27])),
    ...[[-0.5, 2.25], [0.5, 2.25], [-0.5, 1.35], [0, 1.1], [0.5, 1.35]].map(([x, y]) => glow(box(screen, [0.32, 0.32, 0.08], [x, y, 0.34]))),
    box(yellow, [0.4, 0.4, 0.4], [0.7, 3.25, 0]),
  ])

export const coinStack = () =>
  buildProp([
    ...[0, 1, 2, 3, 4].map((coin) => tube(coin % 2 ? '#d8a820' : yellow, 0.5, 0.5, 0.16, [(coin % 3) * 0.07 - 0.07, 0.1 + coin * 0.18, (coin % 2) * 0.08], undefined, 10)),
    tube(yellow, 0.5, 0.5, 0.14, [0.75, 0.5, 0.2], [0, 0, Math.PI / 2 - 0.2], 10),
    glow(box(white, [0.12, 0.34, 0.12], [0, 1.05, 0])),
  ])

export const looseBricks = () =>
  buildProp([
    ...studded(green, 0.4, [0, 0.2, 0]),
    box(blue, [0.8, 0.28, 0.4], [0.7, 0.14, 0.45]),
    box(violet, [0.34, 0.34, 0.34], [-0.6, 0.17, -0.3]),
  ])

export const blockWall = () =>
  buildProp([
    box(blue, [1.1, 1.05, 1.7], [-0.57, 0.52, 0]),
    box(violet, [1.1, 1.05, 1.7], [0.57, 0.52, 0]),
    box(green, [1.1, 1.05, 1.7], [0, 1.6, 0]),
    ...[-0.57, 0.57].map((x) => tube(white, 0.16, 0.16, 0.14, [x, 1.14, 0.5], undefined, 8)),
    ...[-0.25, 0.25].map((x) => tube(green, 0.16, 0.16, 0.14, [x, 2.2, 0], undefined, 8)),
  ])

export const spinningTop = () =>
  buildProp([
    cone(yellow, 1.2, 1.6, [0, 0.8, 0], [Math.PI, 0, 0], 8),
    tube(blue, 1.2, 1.2, 0.45, [0, 1.8, 0], undefined, 8),
    cone(violet, 1.2, 0.8, [0, 2.4, 0], undefined, 8),
    tube(white, 0.14, 0.14, 1, [0, 3.2, 0]),
    glow(gem(screen, [0.3, 0.3, 0.3], [0, 3.8, 0])),
  ])

export const keyPost = () =>
  buildProp([
    box(shadow, [1, 0.5, 1], [0, 0.25, 0]),
    tube(yellow, 0.22, 0.22, 3, [0, 1.9, 0], undefined, 8),
    ...[-0.55, 0.55].map((x) => box(yellow, [0.8, 1.1, 0.28], [x, 3.6, 0])),
    glow(box(screen, [0.34, 0.34, 0.34], [0, 3.6, 0])),
  ])
