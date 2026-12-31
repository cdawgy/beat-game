import { ball, box, buildProp, cone, dome, gem, glow, hoop, rock, tube, type Triple } from '../parts'

const leaf = '#2c5c50'
const bright = '#3f7a62'
const deep = '#1c4038'
const porcelain = '#d8d4e8'
const gravel = '#9aa4ac'
const stone = '#7a8490'
const mint = '#9affc8'
const violet = '#c79bff'

export const hungMask = (hex: string, [x, y, z]: Triple, size = 1) => [
  ball(hex, [0.42 * size, 0.52 * size, 0.18 * size], [x, y, z]),
  box('#20182c', [0.18 * size, 0.09 * size, 0.06 * size], [x - 0.15 * size, y + 0.1 * size, z + 0.17 * size], [0, 0, -0.25]),
  box('#20182c', [0.18 * size, 0.09 * size, 0.06 * size], [x + 0.15 * size, y + 0.1 * size, z + 0.17 * size], [0, 0, 0.25]),
  glow(box(violet, [0.24 * size, 0.06 * size, 0.06 * size], [x, y - 0.22 * size, z + 0.16 * size])),
  cone(violet, 0.14 * size, 0.45 * size, [x - 0.3 * size, y + 0.55 * size, z], [0, 0, 0.6], 3),
  cone(mint, 0.14 * size, 0.5 * size, [x + 0.3 * size, y + 0.55 * size, z], [0, 0, -0.6], 3),
]

const clipped = '#55722c'
const clippedCrest = '#86a444'

export const hedgeBlock = () =>
  buildProp([
    tube(clipped, 1.45, 1.6, 1.3, [0, 0.65, 0], undefined, 10),
    tube(clippedCrest, 1.55, 1.55, 0.2, [0, 1.35, 0], undefined, 10),
    dome(clipped, 1.25, 0.8, [0, 1.4, 0]),
    ball(clippedCrest, [0.55, 0.55, 0.55], [0, 2.6, 0]),
    ...[[-0.7, 0.45], [0.2, 1], [0.85, 0.65]].map(([x, y]) => glow(gem(mint, [0.07, 0.1, 0.07], [x, y, Math.sqrt(2.4 - x * x)]))),
  ])

export const maskedHedge = () =>
  buildProp([
    tube(clipped, 1.4, 1.6, 2, [0, 1, 0], undefined, 10),
    tube(clippedCrest, 1.5, 1.5, 0.22, [0, 2.05, 0], undefined, 10),
    cone(clipped, 1.3, 1.5, [0, 2.9, 0], undefined, 10),
    ball(clippedCrest, [0.35, 0.35, 0.35], [0, 3.75, 0]),
    ...hungMask(porcelain, [-0.45, 1.45, 1.5]),
    ...hungMask(violet, [0.75, 0.85, 1.4], 0.75),
  ])

export const spiralTopiary = () =>
  buildProp([
    tube(stone, 0.75, 0.6, 0.55, [0, 0.27, 0], undefined, 6),
    tube('#4a3a38', 0.11, 0.14, 3, [0, 1.9, 0]),
    ...[[0.95, 1.05], [0.78, 1.75], [0.6, 2.45], [0.44, 3.1]].map(([radius, height], index) => cone(index % 2 ? bright : leaf, radius, 0.8, [0, height, 0], [0.1, index, 0], 7)),
    glow(ball(violet, [0.18, 0.18, 0.18], [0, 3.65, 0])),
  ])

export const gravelUrn = () =>
  buildProp([
    box(stone, [1, 0.3, 1], [0, 0.15, 0]),
    tube(gravel, 0.3, 0.42, 0.45, [0, 0.52, 0], undefined, 8),
    tube(porcelain, 0.75, 0.3, 0.55, [0, 1, 0], undefined, 8),
    tube(gravel, 0.82, 0.82, 0.12, [0, 1.32, 0], undefined, 8),
    ball(leaf, [0.6, 0.45, 0.6], [0, 1.6, 0]),
    glow(gem(mint, [0.14, 0.3, 0.14], [0, 2.15, 0])),
  ])

export const roseArch = () =>
  buildProp([
    ...[-1.5, 1.5].flatMap((x) => [box(leaf, [0.8, 2.6, 0.9], [x, 1.3, 0]), box(stone, [0.95, 0.35, 1.05], [x, 0.17, 0])]),
    hoop(bright, 1.5, 0.42, Math.PI, [0, 2.6, 0]),
    ...hungMask(porcelain, [0, 4.05, 0.45], 0.8),
    ...[-1.5, 1.5].map((x) => glow(gem(violet, [0.16, 0.32, 0.16], [x, 2.95, 0.3]))),
  ])

export const roseUrn = () =>
  buildProp([
    tube(stone, 1.55, 1.7, 0.4, [0, 0.2, 0], undefined, 8),
    tube(gravel, 0.7, 1, 0.7, [0, 0.75, 0], undefined, 8),
    tube(porcelain, 1.6, 0.7, 0.9, [0, 1.55, 0], undefined, 10),
    tube(gravel, 1.68, 1.68, 0.18, [0, 2.05, 0], undefined, 10),
    ball(leaf, [1.35, 0.95, 1.35], [0, 2.45, 0]),
    ...[[-0.8, 2.85, 0.65], [0.75, 2.95, 0.55], [0.05, 3.4, 0], [0.1, 2.75, 1.25], [-0.5, 3.0, -0.8], [0.85, 2.7, -0.7]].map(([x, y, z]) => gem(violet, [0.28, 0.24, 0.28], [x, y, z])),
    ...hungMask(porcelain, [0, 1.45, 1.35], 0.9),
  ])

export const gravelPatch = () =>
  buildProp([[0, 0, 0.3], [0.45, 0.25, 0.18], [-0.35, 0.35, 0.22], [0.1, -0.45, 0.16], [-0.5, -0.2, 0.12]].map(([x, z, size], index) => rock(index % 2 ? '#8a949c' : '#a8b0b4', [size, size * 0.3, size], [x, size * 0.15, z])))

export const hedgeTuft = () =>
  buildProp([...[[0, 0, 0.6], [0.22, 0.12, 0.42], [-0.2, 0.15, 0.48]].map(([x, z, height]) => cone(bright, 0.14, height, [x, height / 2, z], [z, 0, -x], 4))])

export const porcelainGazebo = () =>
  buildProp([
    tube(stone, 2, 2.3, 0.4, [0, 0.2, 0], undefined, 8),
    ...[0, 1, 2, 3, 4, 5].map((index) => tube(porcelain, 0.13, 0.16, 3, [Math.cos(index * 1.047) * 1.6, 1.9, Math.sin(index * 1.047) * 1.6])),
    cone(deep, 2.25, 1.3, [0, 4.05, 0], undefined, 8),
    hoop(violet, 1.85, 0.08, Math.PI * 2, [0, 3.45, 0], [Math.PI / 2, 0, 0]),
    glow(gem(mint, [0.25, 0.55, 0.25], [0, 5.1, 0])),
  ])

const gilt = '#e8c468'

export const maskPost = () =>
  buildProp([
    tube(stone, 0.85, 1, 0.25, [0, 0.12, 0], undefined, 8),
    ...[-0.85, 0.85].flatMap((x) => [tube(gilt, 0.1, 0.13, 2.7, [x, 1.55, 0]), glow(gem(mint, [0.16, 0.26, 0.16], [x, 3.1, 0]))]),
    box(gilt, [1.85, 0.18, 0.18], [0, 2.8, 0]),
    box('#6a4a3a', [0.06, 0.3, 0.06], [0, 2.62, 0]),
    ball('#f0ecfa', [0.6, 0.78, 0.28], [0, 1.75, 0]),
    box('#20182c', [0.28, 0.14, 0.1], [-0.23, 1.93, 0.26], [0, 0, -0.25]),
    box('#20182c', [0.28, 0.14, 0.1], [0.23, 1.93, 0.26], [0, 0, 0.25]),
    glow(box(violet, [0.36, 0.1, 0.08], [0, 1.38, 0.24])),
    ...[-1, 1].flatMap((side) => [box(violet, [0.22, 1.2, 0.06], [side * 1.05, 2.05, 0.1], [0, 0, side * 0.25]), box(mint, [0.16, 0.85, 0.06], [side * 0.82, 2.25, 0.16], [0, 0, side * 0.08])]),
  ])
