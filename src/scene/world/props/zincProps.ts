import { box, buildProp, cone, gem, glow, hoop, rock, tube, type Part } from '../parts'

const zinc = '#77789a'
const zincShade = '#55567a'
const zincLight = '#a6a8c4'
const iron = '#2c2b40'
const pink = '#ff5fc4'
const lime = '#c8ff4a'
const teal = '#2fa6b0'
const mustard = '#d99a2c'
const violet = '#7a52c8'
const rust = '#8a604a'
const rustShade = '#5e443c'

const ribs = (width: number, height: number, z: number, hex: string): Part[] =>
  Array.from({ length: Math.round(width / 0.32) }, (_, index) => box(hex, [0.14, height, 0.1], [-width / 2 + 0.16 + index * 0.32, height / 2, z]))

export const zincShed = () =>
  buildProp([
    box(zinc, [2.8, 1.7, 2.8], [0, 0.85, 0]),
    ...ribs(2.8, 1.7, 1.43, zincLight),
    box(zincShade, [3.3, 0.14, 1.95], [0, 2.1, 0.84], [0.32, 0, 0]),
    box(zincShade, [3.3, 0.14, 1.95], [0, 2.1, -0.84], [-0.32, 0, 0]),
    ...[-1.2, -0.6, 0, 0.6, 1.2].map((x) => box(zincLight, [0.1, 0.1, 1.95], [x, 2.19, 0.84], [0.32, 0, 0])),
    box(iron, [0.7, 1.15, 0.12], [-0.6, 0.58, 1.48]),
    glow(box(lime, [0.62, 0.42, 0.1], [0.65, 1.1, 1.5])),
    box(iron, [0.7, 0.07, 0.14], [0.65, 1.1, 1.54]),
    box(mustard, [0.9, 0.1, 0.5], [0.65, 1.45, 1.6], [0.4, 0, 0]),
  ])

const scoopBin = (y: number, width: number, turn: number, paint: string): Part[] => [
  box(paint, [width, 0.9, width * 0.75], [0, y, 0], [0, turn, 0]),
  box(iron, [width * 0.82, 0.62, 0.1], [Math.sin(turn) * width * 0.39, y, Math.cos(turn) * width * 0.39], [0, turn, 0]),
  glow(hoop(pink, 0.24, 0.05, Math.PI * 2, [Math.sin(turn) * width * 0.46, y, Math.cos(turn) * width * 0.46], [0, turn, 0])),
  box(zincLight, [width * 1.04, 0.07, width * 0.79], [0, y + 0.47, 0], [0, turn, 0]),
]

export const soundTower = () =>
  buildProp([
    box(iron, [2.9, 0.3, 2.4], [0, 0.15, 0]),
    box(teal, [0.7, 0.75, 1.5], [-1.15, 0.65, -0.2], [0, 0.15, 0]),
    box(mustard, [0.7, 0.6, 1.4], [1.15, 0.6, -0.1], [0, -0.2, 0]),
    ...scoopBin(0.68, 1.9, 0, violet),
    ...scoopBin(1.65, 1.6, 0.18, teal),
    ...scoopBin(2.58, 1.25, -0.22, mustard),
    tube(zincLight, 0.55, 0.12, 0.8, [0.1, 3.45, 0.25], [1.25, 0, 0], 8),
    glow(tube(lime, 0.34, 0.34, 0.06, [0.1, 3.58, 0.65], [1.25, 0, 0], 8)),
    tube(iron, 0.05, 0.05, 0.5, [0.1, 3.2, 0.1]),
  ])

const drum = (paint: string, band: string, x: number, z: number, y = 0): Part[] => [
  tube(paint, 0.42, 0.42, 1, [x, y + 0.5, z], undefined, 9),
  tube(band, 0.45, 0.45, 0.1, [x, y + 0.3, z], undefined, 9),
  tube(band, 0.45, 0.45, 0.1, [x, y + 0.72, z], undefined, 9),
  tube(iron, 0.36, 0.36, 0.04, [x, y + 1.02, z], undefined, 9),
]

export const paintedDrums = () =>
  buildProp([...drum(rust, rustShade, -0.4, 0.1), ...drum(zinc, zincShade, 0.45, -0.1), ...drum(rustShade, zincShade, 0.02, -0.02, 1.02)])

export const tyreStack = () =>
  buildProp([
    ...[0, 1, 2].map((level) => hoop('#57557a', 0.5, 0.18, Math.PI * 2, [level * 0.05, 0.18 + level * 0.32, 0], [Math.PI / 2, 0, 0])),
    hoop('#6a688e', 0.48, 0.17, Math.PI * 2, [0.75, 0.55, 0.2], [0.2, 0.5, 0]),
    tube(zinc, 0.12, 0.12, 0.5, [0.1, 1.1, 0]),
    glow(gem(pink, [0.16, 0.2, 0.16], [0.1, 1.45, 0])),
  ])

export const bulbPole = () =>
  buildProp([
    tube(iron, 0.07, 0.1, 3, [-1.4, 1.5, 0]),
    tube(iron, 0.07, 0.1, 3, [1.4, 1.5, 0]),
    ...[0, 1, 2, 3, 4, 5, 6].flatMap((index) => {
      const x = -1.4 + index * 0.467
      const sag = 2.95 - Math.sin((index / 6) * Math.PI) * 0.55
      return [box(iron, [0.48, 0.035, 0.035], [x, sag + 0.05, 0]), glow(gem([pink, lime, '#ffd24a'][index % 3], [0.11, 0.15, 0.11], [x, sag - 0.1, 0]))]
    }),
  ])

export const zincFence = () =>
  buildProp([
    box(zincShade, [2.3, 1.7, 0.16], [0, 0.85, 0]),
    ...[-0.95, -0.57, -0.19, 0.19, 0.57, 0.95].map((x, index) => box(index % 3 ? zinc : '#8d6a62', [0.2, 1.8 + (index % 2) * 0.25, 0.12], [x, 0.95, 0.12])),
    box(iron, [2.4, 0.12, 0.1], [0, 1.45, 0.2]),
    glow(box(pink, [0.7, 0.08, 0.05], [-0.4, 0.9, 0.22], [0, 0, 0.18])),
    glow(box(lime, [0.5, 0.08, 0.05], [0.45, 0.7, 0.22], [0, 0, -0.3])),
  ])

export const sheetScraps = () =>
  buildProp([
    box(zincShade, [0.9, 0.05, 0.6], [0, 0.04, 0], [0, 0.4, 0]),
    ...[-0.25, 0, 0.25].map((x) => box(zinc, [0.09, 0.07, 0.6], [x, 0.07, -x * 0.4], [0, 0.4, 0])),
    rock('#46455f', [0.22, 0.14, 0.2], [0.55, 0.1, 0.3]),
    cone(zincLight, 0.08, 0.2, [-0.5, 0.1, -0.3], undefined, 4),
  ])

export const zincBarrelShards = () => tube(teal, 0.5, 0.5, 0.14, [0, 0, 0]).geometry

export const oilDrum = () =>
  buildProp([
    tube(teal, 0.78, 0.78, 2, [0, 1, 0], undefined, 10),
    ...[0.08, 0.68, 1.34, 1.94].map((y) => tube(mustard, 0.85, 0.85, 0.14, [0, y, 0], undefined, 10)),
    tube(iron, 0.7, 0.7, 0.05, [0, 2.02, 0], undefined, 10),
    glow(tube(lime, 0.18, 0.18, 0.08, [0.3, 2.06, 0.1], undefined, 8)),
    glow(box(pink, [0.55, 0.3, 0.06], [0, 1, 0.78])),
  ])
