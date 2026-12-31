import { box, buildProp, cone, gem, glow, hoop, rock, tube, type Part, type Triple } from '../parts'

const iron = '#596072'
const ironDark = '#2e3240'
const ironLight = '#8890a4'
const brass = '#a89060'
const white = '#f4f8ff'
const molten = '#ffc848'

const cog = (hex: string, radius: number, thickness: number, [x, y, z]: Triple, teeth = 8): Part[] => [
  tube(hex, radius, radius, thickness, [x, y, z], [Math.PI / 2, 0, 0], teeth * 2),
  ...Array.from({ length: teeth }, (_, index) => {
    const angle = (index / teeth) * Math.PI * 2
    return box(hex, [radius * 0.34, radius * 0.34, thickness], [x + Math.sin(angle) * radius * 1.08, y + Math.cos(angle) * radius * 1.08, z], [0, 0, -angle])
  }),
  tube(ironDark, radius * 0.34, radius * 0.34, thickness * 1.25, [x, y, z], [Math.PI / 2, 0, 0], 8),
]

export const gearStack = () => buildProp([box(ironDark, [2.8, 0.5, 1.4], [0, 0.25, 0]), ...cog(iron, 1.5, 0.5, [-0.2, 2.1, 0]), ...cog(brass, 0.85, 0.4, [0.95, 3.7, 0.3]), glow(gem(white, [0.22, 0.22, 0.22], [-0.2, 2.1, 0.4]))])

export const pistonColumn = () =>
  buildProp([
    box(ironDark, [2.4, 0.6, 2.4], [0, 0.3, 0]),
    tube(iron, 0.85, 0.95, 2.4, [0, 1.8, 0], undefined, 8),
    tube(ironLight, 0.45, 0.45, 1.6, [0, 3.6, 0], undefined, 8),
    tube(brass, 0.9, 0.9, 0.5, [0, 4.5, 0], undefined, 8),
    glow(tube(molten, 0.9, 0.9, 0.12, [0, 3, 0], undefined, 8)),
  ])

export const lightningRod = () =>
  buildProp([
    cone(ironDark, 0.55, 0.6, [0, 0.3, 0], undefined, 4),
    tube(ironLight, 0.08, 0.12, 2.6, [0, 1.6, 0]),
    ...[1.1, 1.6].map((height) => hoop(brass, 0.3, 0.06, Math.PI * 2, [0, height, 0], [Math.PI / 2, 0, 0])),
    glow(gem(white, [0.24, 0.34, 0.24], [0, 3.1, 0])),
    glow(box(white, [0.06, 0.5, 0.06], [0.2, 3.5, 0], [0, 0, -0.7])),
    glow(box(white, [0.06, 0.45, 0.06], [-0.2, 3.55, 0], [0, 0, 0.7])),
  ])

export const flatCog = () =>
  buildProp([
    tube(ironLight, 0.62, 0.62, 0.12, [0, 0.07, 0], undefined, 12),
    ...Array.from({ length: 6 }, (_, index) => box(ironLight, [0.24, 0.12, 0.24], [Math.sin((index / 6) * Math.PI * 2) * 0.7, 0.07, Math.cos((index / 6) * Math.PI * 2) * 0.7], [0, (index / 6) * Math.PI * 2, 0])),
    tube(ironDark, 0.2, 0.2, 0.18, [0, 0.09, 0]),
  ])

export const brokenTooth = () =>
  buildProp([
    box(iron, [0.9, 0.45, 0.6], [0, 0.22, 0], [0.1, 0.5, 0]),
    rock(ironDark, [0.3, 0.22, 0.3], [0.65, 0.15, 0.35]),
    glow(box(molten, [0.5, 0.06, 0.16], [-0.3, 0.06, -0.5], [0, 0.7, 0])),
  ])

export const engineWall = () =>
  buildProp([
    box(iron, [2.25, 1.9, 1.5], [0, 0.95, 0]),
    box(ironLight, [2.35, 0.3, 1.65], [0, 2, 0]),
    ...cog(brass, 0.6, 0.24, [0, 1.05, 0.82]),
    glow(box(molten, [2.27, 0.1, 1.52], [0, 0.3, 0])),
  ])

export const greatGear = () =>
  buildProp([
    box(ironDark, [1, 1.6, 0.9], [0, 0.6, -0.7]),
    ...cog(iron, 3, 0.8, [0, 2.6, 0], 12),
    hoop(ironLight, 1.9, 0.18, Math.PI * 2, [0, 2.6, 0.45]),
    glow(hoop(white, 1.25, 0.1, Math.PI * 2, [0, 2.6, 0.48])),
  ])
