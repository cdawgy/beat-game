import { box, buildProp, cone, gem, glow, hoop, rock, tube, type Part, type Triple } from '../parts'

const iron = '#2c4054'
const ironDark = '#1a2634'
const ironLit = '#44607a'
const blue = '#3c6c94'
const rime = '#7c9aae'
const ice = '#6ca4bc'
const brass = '#a47848'
const teal = '#6affea'
const amber = '#ffb45a'

const icicles = (from: number, to: number, y: number, z: number, count: number): Part[] =>
  Array.from({ length: count }, (_, index) => cone(ice, 0.08, 0.3 + (index % 3) * 0.14, [from + ((to - from) * index) / (count - 1), y - 0.2, z], [Math.PI, 0, 0], 4))

const cog = (radius: number, teeth: number, depth: number, hex: string, [x, y, z]: Triple, turn = 0): Part[] => [
  tube(hex, radius, radius, depth, [x, y, z], [Math.PI / 2, turn, 0], 10),
  ...Array.from({ length: teeth }, (_, index) => {
    const angle = (index / teeth) * Math.PI * 2
    return box(hex, [radius * 0.34, radius * 0.34, depth * 0.9], [x + Math.sin(angle) * radius * 1.1 * Math.cos(turn), y + Math.cos(angle) * radius * 1.1, z - Math.sin(angle) * radius * 1.1 * Math.sin(turn)], [0, turn, -angle])
  }),
  tube(ironDark, radius * 0.3, radius * 0.3, depth * 1.2, [x, y, z], [Math.PI / 2, turn, 0], 8),
]

export const sunkCogs = () =>
  buildProp([
    box(ironDark, [3, 0.45, 2.6], [0, 0.22, 0]),
    ...cog(1.35, 10, 0.7, blue, [-0.25, 1.15, -0.45]),
    ...cog(0.8, 8, 0.6, ironLit, [0.85, 0.8, 0.55]),
    box(rime, [0.7, 0.16, 0.75], [-0.25, 2.75, -0.45]),
    ...icicles(-1.3, 0.8, 1, 0.2, 4),
    glow(gem(teal, [0.14, 0.14, 0.1], [-0.25, 1.15, 0])),
  ])

export const stoppedBoiler = () =>
  buildProp([
    box(ironDark, [2.6, 0.5, 2.5], [0, 0.25, 0]),
    tube(iron, 1.15, 1.25, 1.7, [-0.15, 1.35, 0], undefined, 9),
    tube(brass, 1.22, 1.22, 0.16, [-0.15, 1.1, 0], undefined, 9),
    tube(brass, 1.19, 1.19, 0.16, [-0.15, 1.85, 0], undefined, 9),
    cone(rime, 1.2, 0.6, [-0.15, 2.5, 0], undefined, 9),
    tube(ironLit, 0.2, 0.2, 1.4, [0.6, 2.8, -0.4], [0, 0, -0.2], 6),
    tube(ironLit, 0.3, 0.3, 0.2, [0.74, 3.5, -0.4], [0, 0, -0.2], 6),
    box(ironLit, [0.5, 1, 1], [1.15, 0.9, 0.3]),
    glow(box(amber, [0.6, 0.45, 0.06], [-0.15, 0.85, 1.22])),
    ...[-0.36, -0.15, 0.06].map((x) => box(ironDark, [0.07, 0.5, 0.06], [x, 0.85, 1.27])),
  ])

export const boltHeap = () =>
  buildProp([
    rock(ironDark, [0.8, 0.22, 0.7], [0, 0.1, 0]),
    ...[[-0.35, 0.3, 0.2, 0.3], [0.3, 0.32, -0.15, 1.4], [0.05, 0.55, 0.05, 2.3]].map(([x, y, z, turn]) => tube(ironLit, 0.24, 0.24, 0.3, [x, y, z], [0.5, turn, 0.3], 6)),
    tube(brass, 0.09, 0.09, 0.8, [0.2, 0.55, 0.3], [0, 0.4, 1.1], 5),
    glow(gem(teal, [0.08, 0.05, 0.08], [0.05, 0.75, 0.05])),
  ])

export const valvePost = () =>
  buildProp([
    box(ironDark, [0.7, 0.25, 0.7], [0, 0.12, 0]),
    tube(iron, 0.18, 0.18, 1.2, [0, 0.8, 0], undefined, 6),
    hoop(brass, 0.42, 0.07, Math.PI * 2, [0, 1.45, 0], [Math.PI / 2 - 0.4, 0, 0]),
    box(brass, [0.82, 0.07, 0.07], [0, 1.45, 0], [-0.4, 0, 0]),
    glow(gem(amber, [0.1, 0.14, 0.1], [0, 1.72, -0.05])),
  ])

export const pipeRun = () =>
  buildProp([
    ...[-0.95, 0.95].map((x) => box(ironDark, [0.35, 1.2, 0.75], [x, 0.6, 0])),
    tube(iron, 0.3, 0.3, 2.45, [0, 1.3, 0.05], [0, 0, Math.PI / 2], 7),
    tube(ironLit, 0.2, 0.2, 2.45, [0, 0.68, -0.15], [0, 0, Math.PI / 2], 6),
    ...[-0.55, 0.45].map((x) => tube(brass, 0.37, 0.37, 0.16, [x, 1.3, 0.05], [0, 0, Math.PI / 2], 7)),
    box(rime, [2.3, 0.08, 0.32], [0, 1.62, 0.05]),
    ...icicles(-0.8, 0.8, 1.05, 0.2, 6),
    glow(box(teal, [0.12, 0.12, 0.05], [-0.05, 1.3, 0.37])),
  ])

export const frozenHammer = () =>
  buildProp([
    box(ironDark, [2.4, 1, 2.4], [0, 0.5, 0]),
    box(iron, [0.7, 3.4, 0.9], [-0.9, 2.5, -0.4]),
    box(ironLit, [2.4, 0.45, 0.55], [0.15, 4, -0.4], [0, 0, 0.32]),
    box(blue, [1.2, 1.1, 1.2], [1.15, 4.1, -0.4], [0, 0, 0.32]),
    box(brass, [1.3, 0.2, 1.3], [1.28, 3.72, -0.4], [0, 0, 0.32]),
    ...cog(0.55, 7, 0.4, blue, [-0.9, 3.9, 0.2]),
    box(rime, [1.1, 0.16, 1.1], [0.95, 4.72, -0.4], [0, 0, 0.32]),
    ...icicles(0.4, 1.7, 3.5, 0, 4),
  ])

export const workLamp = () =>
  buildProp([
    box(ironDark, [0.8, 0.3, 0.8], [0, 0.15, 0]),
    tube(iron, 0.1, 0.16, 2.4, [0, 1.5, 0], undefined, 5),
    box(ironLit, [0.9, 0.12, 0.14], [0.3, 2.68, 0]),
    cone(brass, 0.34, 0.34, [0.68, 2.5, 0], undefined, 6),
    glow(gem(teal, [0.14, 0.18, 0.14], [0.68, 2.22, 0])),
  ])

export const girderStack = () =>
  buildProp([
    rock(ironDark, [1.3, 0.7, 1.2], [0, 0.4, 0]),
    box(iron, [2.6, 0.3, 0.3], [0, 1.1, 0.3], [0, 0.4, 0.25]),
    box(ironLit, [2.4, 0.3, 0.3], [0.1, 1.45, -0.25], [0, -0.6, -0.2]),
    box(rime, [1.2, 0.1, 0.34], [0.55, 1.45, 0.05], [0, 0.4, 0.25]),
  ])

export const forgeWorks = () =>
  buildProp([
    box(ironDark, [9, 3, 2], [0, 1.5, 0]),
    ...[-3.2, 3.2].flatMap((x) => [tube(iron, 0.7, 0.9, 5, [x, 5, 0], undefined, 7), tube(brass, 0.82, 0.82, 0.4, [x, 7.3, 0], undefined, 7)]),
    ...cog(2.3, 12, 0.6, blue, [0, 5.2, 0.4]),
    ...[-2, -1, 0, 1, 2].map((step) => glow(box(amber, [0.5, 0.8, 0.1], [step * 1.5, 1.3, 1.05]))),
    ...icicles(-4.2, 4.2, 3, 1.1, 12),
  ])

export const frozenCrate = () =>
  buildProp([
    box('#8a5c3c', [1.25, 1.1, 1.25], [0, 0.62, 0], [0, 0.35, 0]),
    ...[0.14, 1.12].map((y) => box('#5c3a2c', [1.34, 0.14, 1.34], [0, y, 0], [0, 0.35, 0])),
    box('#a87848', [0.16, 1.45, 0.08], [0.23, 0.62, 0.62], [0, 0.35, 0.82]),
    ...[[-0.62, 0.4, -0.4], [0.7, 0.3, 0.2], [-0.3, 0.3, 0.75]].map(([x, y, z], index) => gem(ice, [0.28, 0.55 - index * 0.08, 0.28], [x, y, z], [0.2, index, 0.3])),
    glow(box(amber, [0.5, 0.2, 0.05], [0.23, 0.85, 0.66], [0, 0.35, 0])),
    glow(gem('#ffe0a0', [0.16, 0.24, 0.16], [0, 1.55, 0])),
  ])
