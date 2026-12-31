import { box, buildProp, cone, gem, glow, hoop, rock, tube, type Part, type Triple } from '../parts'

const blackStone = '#2a2c3a'
const blackLight = '#40445a'
const copper = '#c0764a'
const copperDeep = '#8a4c34'
const verdigris = '#4a9a88'
const storm = '#9fd0ff'
const iron = '#6c7488'

const chain = ([x, y, z]: Triple, links: number, size = 0.24): Part[] =>
  Array.from({ length: links }, (_, link) => hoop(iron, size, size * 0.28, Math.PI * 2, [x, y - link * size * 1.55, z], [0, link % 2 ? Math.PI / 2 : 0, 0]))

const bell = ([x, y, z]: Triple, size: number): Part[] => [
  tube(copper, size * 0.42, size * 0.72, size * 0.9, [x, y, z], undefined, 9),
  tube(copperDeep, size * 0.9, size * 0.9, size * 0.18, [x, y - size * 0.5, z], undefined, 9),
  tube(copper, size * 0.24, size * 0.42, size * 0.26, [x, y + size * 0.56, z], undefined, 9),
  tube(verdigris, size * 0.62, size * 0.66, size * 0.12, [x, y - size * 0.16, z], undefined, 9),
  glow(gem(storm, [size * 0.14, size * 0.24, size * 0.14], [x, y - size * 0.68, z])),
]

export const blackPillar = () =>
  buildProp([
    box(blackLight, [2.4, 0.5, 2.4], [0, 0.25, 0]),
    tube(blackStone, 0.78, 0.92, 3.8, [0, 2.4, 0], undefined, 6),
    tube(copper, 0.96, 0.96, 0.22, [0, 1, 0], undefined, 6),
    tube(copper, 0.9, 0.9, 0.22, [0, 3.6, 0], undefined, 6),
    box(blackLight, [2, 0.4, 2], [0, 4.45, 0]),
    glow(box(storm, [0.1, 2.3, 0.08], [0, 2.3, 0.78], [0, 0, 0.06])),
  ])

export const bellFrame = () =>
  buildProp([
    box(blackLight, [3.2, 0.3, 1.5], [0, 0.15, 0]),
    box(blackStone, [0.5, 3.2, 0.6], [-1.3, 1.75, 0]),
    box(blackStone, [0.5, 3.2, 0.6], [1.3, 1.75, 0]),
    box(copperDeep, [3.5, 0.42, 0.75], [0, 3.5, 0]),
    cone(copper, 0.3, 0.7, [-1.3, 4.05, 0], undefined, 4),
    cone(copper, 0.3, 0.7, [1.3, 4.05, 0], undefined, 4),
    ...bell([0, 2.3, 0], 1.15),
  ])

export const lightningSpire = () =>
  buildProp([
    rock(blackLight, [1.5, 0.55, 1.4], [0, 0.3, 0]),
    cone(blackStone, 0.95, 3.6, [0, 2, 0], undefined, 4),
    tube(iron, 0.06, 0.06, 1.3, [0, 4.1, 0]),
    ...[[1.4, 0.72], [2.2, 0.55], [3, 0.38]].map(([y, radius]) => hoop(copper, radius, 0.1, Math.PI * 2, [0, y, 0], [Math.PI / 2, 0, 0])),
    glow(gem(storm, [0.24, 0.4, 0.24], [0, 4.8, 0])),
  ])

export const chainStump = () =>
  buildProp([
    box(blackLight, [1.25, 0.4, 1.25], [0, 0.2, 0]),
    tube(blackStone, 0.45, 0.55, 0.85, [0, 0.8, 0], undefined, 6),
    hoop(iron, 0.56, 0.13, Math.PI * 2, [0, 0.72, 0], [Math.PI / 2, 0.2, 0]),
    hoop(iron, 0.52, 0.12, Math.PI * 2, [0, 1, 0], [Math.PI / 2, -0.2, 0]),
    tube(copper, 0.55, 0.45, 0.22, [0, 1.32, 0], undefined, 6),
    glow(gem(storm, [0.18, 0.28, 0.18], [0, 1.72, 0])),
  ])

export const floorChain = () =>
  buildProp(Array.from({ length: 5 }, (_, link) => hoop(iron, 0.2, 0.055, Math.PI * 2, [(link - 2) * 0.33, 0.05, Math.sin(link) * 0.12], [Math.PI / 2 + (link % 2) * 0.35, 0, 0])))

export const rainPool = () => buildProp([tube('#34496a', 0.7, 0.7, 0.04, [0, 0.02, 0], undefined, 7), glow(hoop('#5a86b8', 0.42, 0.025, Math.PI * 2, [0.05, 0.05, 0], [Math.PI / 2, 0, 0]))])

export const copperStud = () => buildProp([tube(copper, 0.22, 0.28, 0.08, [0, 0.04, 0], undefined, 6), tube(verdigris, 0.11, 0.11, 0.1, [0, 0.06, 0], undefined, 6)])

const around = <Made>(count: number, create: (angle: number, index: number) => Made) =>
  Array.from({ length: count }, (_, index) => create((index / count) * Math.PI * 2, index))

export const hangingChains = () =>
  buildProp(
    around(4, (angle, index) => {
      const x = Math.cos(angle) * 1.35
      const z = Math.sin(angle) * 1.35
      return [...chain([x, -0.2, z], 7 + (index % 3) * 3), box(copperDeep, [0.4, 0.3, 0.4], [x * 0.95, -0.15, z * 0.95])]
    }).flat(),
  )

export const templeUnderside = () =>
  buildProp([
    box(blackStone, [2.1, 2.6, 2.1], [0, -2.2, 0], [0, 0.4, 0]),
    box(copperDeep, [2.3, 0.25, 2.3], [0, -1.4, 0], [0, 0.4, 0]),
    cone(blackLight, 1.3, 2.4, [0, -4.7, 0], [Math.PI, 0, 0], 4),
    glow(box(storm, [0.09, 1.4, 0.09], [1.1, -2.4, 0.6], [0, 0, 0.25])),
  ])

export const chainedColumn = () =>
  buildProp([
    box(blackLight, [2.8, 0.7, 2.8], [0, 0.35, 0]),
    tube(blackStone, 0.95, 1.1, 6.4, [0, 3.9, 0], undefined, 6),
    tube(copper, 1.14, 1.14, 0.3, [0, 1.6, 0], undefined, 6),
    tube(copper, 1.06, 1.06, 0.3, [0, 6, 0], undefined, 6),
    box(blackLight, [2.4, 0.55, 2.4], [0, 7.35, 0]),
    ...chain([1.35, 7, 0.4], 9, 0.3),
    ...chain([-1.35, 7, 0.4], 6, 0.3),
    glow(gem(storm, [0.4, 0.75, 0.4], [0, 8.4, 0])),
  ])

export const greatBell = () =>
  buildProp([
    box(blackStone, [0.8, 6.4, 0.9], [-2.6, 3.2, 0]),
    box(blackStone, [0.8, 6.4, 0.9], [2.6, 3.2, 0]),
    box(copperDeep, [7, 0.7, 1.1], [0, 6.6, 0]),
    cone(copper, 0.55, 1.4, [-2.6, 7.6, 0], undefined, 4),
    cone(copper, 0.55, 1.4, [2.6, 7.6, 0], undefined, 4),
    ...chain([0, 6.3, 0], 3, 0.3),
    ...bell([0, 3.7, 0], 2.3),
  ])

export const copperUrn = () =>
  buildProp([
    tube(copperDeep, 0.4, 0.56, 0.22, [0, 0.11, 0], undefined, 8),
    tube('#e08a54', 0.88, 0.4, 0.75, [0, 0.58, 0], undefined, 8),
    tube(verdigris, 0.94, 0.94, 0.2, [0, 1.04, 0], undefined, 8),
    tube('#f0a066', 0.5, 0.88, 0.62, [0, 1.44, 0], undefined, 8),
    tube(copperDeep, 0.4, 0.46, 0.3, [0, 1.88, 0], undefined, 8),
    tube('#ffc090', 0.66, 0.52, 0.18, [0, 2.1, 0], undefined, 8),
    glow(tube('#bfe4ff', 0.45, 0.45, 0.06, [0, 2.21, 0], undefined, 8)),
    ...[1, -1].map((side) => hoop(verdigris, 0.3, 0.1, Math.PI * 2, [side * 0.86, 1.44, 0])),
    glow(box('#bfe4ff', [0.08, 0.42, 0.06], [0.1, 0.62, 0.7], [-0.45, 0, -0.5])),
  ])
