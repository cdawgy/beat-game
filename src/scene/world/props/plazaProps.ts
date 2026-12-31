import { box, buildProp, cone, gem, glow, rock, tube, type Part, type Triple } from '../parts'

const stone = '#706478'
const stonePale = '#887c84'
const stoneDark = '#33283a'
const sand = '#806844'
const goldStone = '#8c6c28'
const jade = '#2c7468'
const lamp = '#ffd23c'
const sky = '#58e0ff'

const glyphs = ([x, y, z]: Triple, width: number): Part[] => [-1, 0, 1].map((column) => glow(box(column ? sky : lamp, [width * 0.14, width * 0.14, 0.05], [x + column * width * 0.3, y, z], [0, 0, column ? 0 : Math.PI / 4])))

export const steppedTower = () =>
  buildProp([
    ...[0, 1, 2, 3].flatMap((step) => {
      const width = 2.55 - step * 0.52
      return [box(step % 2 ? stone : stonePale, [width, 0.8, width], [0, 0.4 + step * 0.86, 0]), box(goldStone, [width + 0.12, 0.1, width + 0.12], [0, 0.82 + step * 0.86, 0])]
    }),
    ...[0, 1, 2, 3].map((step) => box(stoneDark, [0.6, 0.3, 0.3], [0, 0.15 + step * 0.86, 1.42 - step * 0.26])),
    ...glyphs([0, 0.5, 1.3], 2),
    box(jade, [0.7, 0.55, 0.7], [0, 3.75, 0]),
    glow(gem(lamp, [0.22, 0.34, 0.22], [0, 4.4, 0])),
  ])

export const serpentAltar = () =>
  buildProp([
    box(stoneDark, [2.5, 0.45, 2.3], [0, 0.22, 0]),
    box(stone, [2.1, 0.7, 1.9], [0, 0.8, 0]),
    box(goldStone, [2.3, 0.18, 2.1], [0, 1.24, 0]),
    ...[-0.85, 0.85].flatMap((x) => [
      box(jade, [0.45, 0.45, 2.4], [x, 1.55, 0]),
      box(jade, [0.6, 0.55, 0.65], [x, 1.7, 1.2]),
      box(stonePale, [0.64, 0.14, 0.7], [x, 1.42, 1.25]),
      glow(box(sky, [0.14, 0.12, 0.05], [x, 1.8, 1.55])),
    ]),
    cone(sand, 0.62, 0.8, [0, 1.73, -0.2], [0, Math.PI / 4, 0], 4),
    ...glyphs([0, 0.8, 0.97], 1.8),
  ])

export const brazier = () =>
  buildProp([
    box(stoneDark, [0.9, 0.22, 0.9], [0, 0.11, 0]),
    tube(stoneDark, 0.3, 0.42, 0.5, [0, 0.46, 0], undefined, 8),
    tube('#463a52', 0.82, 0.42, 0.3, [0, 0.84, 0], undefined, 8),
    tube(stoneDark, 0.66, 0.66, 0.05, [0, 1, 0], undefined, 8),
    ...[[0, 1.34, 0, 0.62], [-0.3, 1.2, 0.14, 0.36], [0.3, 1.19, -0.12, 0.38]].map(([x, y, z, height]) => glow(cone('#a8f0f8', height * 0.3, height, [x, y, z], undefined, 5))),
  ])

export const offeringBench = () =>
  buildProp([
    ...[-0.5, 0.5].map((x) => box(stoneDark, [0.3, 0.45, 0.75], [x, 0.22, 0])),
    box(stonePale, [1.5, 0.2, 0.85], [0, 0.55, 0]),
    box(jade, [0.5, 0.14, 0.87], [0, 0.66, 0]),
    ...[-0.5, 0.5].map((x) => tube(sand, 0.17, 0.11, 0.35, [x, 0.82, 0], undefined, 6)),
    glow(gem(sky, [0.08, 0.12, 0.08], [0, 0.85, 0.1])),
  ])

export const goldChips = () =>
  buildProp([
    ...[[0, 0, 0.4], [0.38, 0.25, 0.3], [-0.35, -0.2, 0.34]].map(([x, z, size], index) => box(index ? sand : goldStone, [size, 0.04, size * 0.8], [x, 0.02, z], [0, index * 0.9 + 0.3, 0])),
    rock(stone, [0.11, 0.08, 0.11], [-0.3, 0.06, 0.35]),
    glow(gem(lamp, [0.05, 0.04, 0.05], [0.15, 0.08, -0.3])),
  ])

export const glyphWall = () =>
  buildProp([
    box(stone, [2.4, 1.3, 0.75], [0, 0.65, 0]),
    box(goldStone, [2.5, 0.16, 0.85], [0, 1.36, 0]),
    ...[-0.9, -0.3, 0.3, 0.9].map((x) => box(stonePale, [0.38, 0.3, 0.75], [x, 1.58, 0])),
    ...[-0.6, 0.6].flatMap((x) => [box(stoneDark, [0.8, 0.7, 0.05], [x, 0.65, 0.39]), ...glyphs([x, 0.65, 0.43], 0.75)]),
  ])

export const sunBanner = () =>
  buildProp([
    box(stone, [1.6, 0.7, 1.4], [0, 0.35, 0]),
    ...[-0.6, 0.6].map((x) => tube(stoneDark, 0.08, 0.1, 2.9, [x, 2.1, 0], undefined, 5)),
    box(goldStone, [1.5, 0.12, 0.12], [0, 3.55, 0]),
    box('#5c4088', [1.05, 1.7, 0.07], [0, 2.6, 0]),
    cone('#5c4088', 0.52, 0.5, [0, 1.5, 0], [Math.PI, 0, 0], 3),
    glow(gem(lamp, [0.3, 0.3, 0.08], [0, 2.75, 0.08])),
    ...[[0, 3.2], [0, 2.3], [-0.38, 2.75], [0.38, 2.75]].map(([x, y]) => glow(gem(lamp, [0.09, 0.12, 0.04], [x, y, 0.07]))),
  ])

export const calendarStone = () =>
  buildProp([
    box(stoneDark, [4.2, 0.6, 1.8], [0, 0.3, 0]),
    ...[-1.75, 1.75].map((x) => box(stone, [0.6, 2.4, 1.2], [x, 1.8, 0])),
    tube(stonePale, 1.8, 1.8, 0.55, [0, 2.4, 0], [Math.PI / 2, 0, 0], 12),
    tube(goldStone, 1.3, 1.3, 0.12, [0, 2.4, 0.32], [Math.PI / 2, 0, 0], 12),
    tube(stone, 0.75, 0.75, 0.14, [0, 2.4, 0.38], [Math.PI / 2, 0, 0], 10),
    ...Array.from({ length: 8 }, (_, index) => glow(box(index % 2 ? sky : lamp, [0.18, 0.32, 0.06], [Math.sin(index * 0.785) * 1.55, 2.4 + Math.cos(index * 0.785) * 1.55, 0.3], [0, 0, -index * 0.785]))),
    glow(gem(lamp, [0.3, 0.4, 0.14], [0, 2.4, 0.5])),
  ])

export const sunstone = () =>
  buildProp([
    ...[0, 1, 2].map((index) => box(sand, [0.16, 1.2, 0.16], [Math.sin(index * 2.09) * 0.55, 0.45, Math.cos(index * 2.09) * 0.55], [-Math.cos(index * 2.09) * 0.45, 0, Math.sin(index * 2.09) * 0.45])),
    tube('#d8a020', 0.55, 0.4, 0.2, [0, 0.95, 0], undefined, 6),
    glow(gem('#ffb020', [0.72, 1, 0.72], [0, 1.95, 0])),
    ...[-1, 1].map((side) => glow(gem('#fff0a0', [0.24, 0.45, 0.24], [side * 0.72, 1.35, side * 0.25], [0, 0, -side * 0.45]))),
    glow(gem('#fff8d0', [0.14, 0.2, 0.14], [0, 3.1, 0])),
  ])
