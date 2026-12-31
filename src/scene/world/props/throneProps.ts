import { box, buildProp, cone, gem, glow, rock, tube, type Part, type Triple } from '../parts'

const stone = '#363c6c'
const stoneDark = '#1b1f44'
const stoneLit = '#4c548a'
const frost = '#7c88b4'
const banner = '#3c4a8c'
const bannerTorn = '#54407c'
const ice = '#5c90c4'
const iceLit = '#80b0d8'
const iron = '#2c2c48'
const pale = '#d0e4ff'
const blue = '#6ab8ff'

const merlons = (radius: number, y: number, count: number, [x, z]: [number, number] = [0, 0]): Part[] =>
  Array.from({ length: count }, (_, index) => {
    const angle = (index / count) * Math.PI * 2
    return box(stoneLit, [0.42, 0.5, 0.3], [x + Math.sin(angle) * radius, y, z + Math.cos(angle) * radius], [0, angle, 0])
  })

export const leaningTower = () => {
  const lean: Triple = [0, 0, 0.13]
  const at = (y: number, z = 0): Triple => [-Math.sin(0.13) * y, Math.cos(0.13) * y, z]
  return buildProp([
    rock(stoneDark, [1.55, 0.5, 1.5], [0, 0.2, 0]),
    tube(stone, 1.05, 1.35, 3, at(1.7), lean, 9),
    tube(stoneLit, 1.14, 1.14, 0.22, at(3.2), lean, 9),
    tube(stone, 0.88, 1.02, 2, at(4.3), lean, 9),
    ...[0, 1.3, 2.5, 3.8, 5].map((angle) => box(stoneDark, [0.42, 0.65, 0.3], [at(5.5)[0] + Math.sin(angle) * 0.82, 5.45, Math.cos(angle) * 0.82], [0, angle, 0])),
    ...[1.5, 2.6, 4.2].map((y) => glow(box(blue, [0.18, 0.42, 0.08], at(y, y > 3.2 ? 0.98 : 1.32 - y * 0.06), lean))),
  ])
}

export const brokenWall = () =>
  buildProp([
    box(stoneDark, [2.45, 0.8, 0.8], [0, 0.4, 0]),
    ...[
      [-0.85, 1.5],
      [-0.05, 0.9],
      [0.8, 1.9],
    ].flatMap(([x, height], index) => [box(stone, [0.7, height, 0.62], [x, 0.8 + height / 2, 0]), box(index % 2 ? frost : stoneLit, [0.78, 0.14, 0.7], [x, 0.85 + height, 0], [0, 0, (index - 1) * 0.12])]),
    glow(box(blue, [0.14, 0.55, 0.06], [0.8, 1.7, 0.33])),
  ])

export const tornBanner = () =>
  buildProp([
    rock(stoneDark, [0.55, 0.2, 0.55], [0, 0.1, 0]),
    tube(iron, 0.07, 0.09, 2.7, [0, 1.45, 0], undefined, 5),
    box(iron, [1.2, 0.09, 0.09], [0.5, 2.7, 0]),
    ...[0.18, 0.5, 0.82].flatMap((x, index) => {
      const length = [1.4, 0.85, 1.15][index]
      return [box(index % 2 ? bannerTorn : banner, [0.3, length, 0.06], [x, 2.66 - length / 2, 0]), cone(index % 2 ? bannerTorn : banner, 0.16, 0.42, [x, 2.66 - length - 0.2, 0], [Math.PI, 0, 0], 3)]
    }),
    glow(box(pale, [0.16, 0.16, 0.05], [0.18, 2.2, 0.05], [0, 0, Math.PI / 4])),
    glow(gem(blue, [0.1, 0.18, 0.1], [0, 2.95, 0])),
  ])

export const fallenDrum = () =>
  buildProp([
    rock(stoneDark, [0.8, 0.18, 0.75], [0, 0.08, 0]),
    tube(stone, 0.45, 0.45, 0.9, [-0.15, 0.45, 0], [0, 0.5, Math.PI / 2], 9),
    tube(stoneLit, 0.5, 0.5, 0.14, [0.2, 0.45, -0.19], [0, 0.5, Math.PI / 2], 9),
    tube(stoneLit, 0.34, 0.34, 0.4, [0.4, 0.22, 0.45], [0.2, 0, 0], 9),
    glow(box(blue, [0.45, 0.06, 0.06], [-0.2, 0.93, 0], [0, 0.5, 0])),
  ])

export const rooflessColumn = () =>
  buildProp([
    box(stoneDark, [2.6, 0.5, 2.6], [0, 0.25, 0]),
    box(stoneLit, [2.1, 0.3, 2.1], [0, 0.62, 0], [0, 0.4, 0]),
    tube(stone, 0.6, 0.72, 4.4, [0, 2.7, 0], undefined, 8),
    ...[0.75, 4.75].map((y) => tube(stoneLit, 0.85, 0.85, 0.25, [0, y, 0], undefined, 8)),
    box(stoneLit, [2.1, 0.4, 0.9], [0.4, 5.15, 0], [0, 0, 0.09]),
    box(frost, [1.2, 0.14, 0.95], [0.75, 5.44, 0], [0, 0, 0.09]),
    ...[[-0.35, 0.7], [0.05, 1.05], [0.3, 0.45]].map(([x, height]) => cone('#a4b0d4', 0.24, height, [x, 5.35 + height / 2, 0], [0, x * 3, 0], 4)),
  ])

export const spireTower = () =>
  buildProp([
    rock(stoneDark, [1.8, 1, 1.7], [0, 0.4, 0]),
    tube(stone, 0.8, 1.15, 5.5, [0.3, 3.4, 0], [0, 0, -0.11], 8),
    tube(stoneLit, 1.1, 0.9, 0.4, [0.62, 6.2, 0], [0, 0, -0.11], 8),
    ...merlons(0.92, 6.6, 7, [0.66, 0]),
    cone(stoneDark, 0.7, 1.7, [0.75, 7.3, 0], [0, 0, -0.11], 8),
    ...[2.4, 4, 5.2].map((y) => glow(box(blue, [0.22, 0.45, 0.08], [0.03 + y * 0.09, y, 1.1 - y * 0.05], [0, 0, -0.11]))),
  ])

export const nearStars = () =>
  buildProp(
    (
      [
        [-0.9, 2.6, 0, 0.16],
        [0.5, 3.6, -0.4, 0.24],
        [1.1, 2.1, 0.5, 0.12],
        [-0.2, 4.4, 0.3, 0.11],
      ] as const
    ).flatMap(([x, y, z, size]) => [glow(gem(pale, [size, size * 1.5, size], [x, y, z])), glow(box(blue, [size * 4, 0.04, 0.04], [x, y, z])), glow(box(blue, [0.04, size * 5, 0.04], [x, y, z]))]),
  )

export const emptyHall = () =>
  buildProp([
    box(stoneDark, [11, 1, 2.5], [0, 0.5, 0]),
    ...[-4.6, -2.3, 2.3, 4.6].flatMap((x, index) => {
      const height = [4, 6, 6.5, 3.2][index]
      return [tube(stone, 0.55, 0.65, height, [x, 1 + height / 2, 0], [0, 0, x * -0.012], 7), box(stoneLit, [1.5, 0.35, 1.3], [x + height * x * 0.006, 1.15 + height, 0])]
    }),
    box(stone, [3.2, 2, 1.6], [0, 2, -0.2]),
    box(stoneDark, [2.2, 3.6, 0.5], [0, 4.6, -0.8]),
    ...[-1, 0, 1].map((step) => cone(stoneLit, 0.35, 1.3 - Math.abs(step) * 0.4, [step * 0.75, 6.9 - Math.abs(step) * 0.2, -0.8], undefined, 4)),
    ...[-3.4, 3.4].flatMap((x) => [box(banner, [1, 2.6, 0.12], [x, 4, 0.2]), cone(banner, 0.4, 0.9, [x - 0.2, 2.25, 0.2], [Math.PI, 0, 0], 3)]),
    glow(box(blue, [0.5, 0.5, 0.1], [0, 4.6, -0.5], [0, 0, Math.PI / 4])),
  ])

export const iceUrn = () =>
  buildProp([
    tube(ice, 0.42, 0.58, 0.22, [0, 0.11, 0], undefined, 9),
    tube(iceLit, 0.95, 0.45, 0.75, [0, 0.58, 0], undefined, 9),
    tube(ice, 0.5, 0.95, 0.55, [0, 1.22, 0], undefined, 9),
    tube(iceLit, 0.36, 0.45, 0.35, [0, 1.65, 0], undefined, 9),
    tube('#d0a860', 0.56, 0.48, 0.16, [0, 1.9, 0], undefined, 9),
    tube('#d0a860', 0.98, 0.98, 0.1, [0, 0.95, 0], undefined, 9),
    ...[-1, 1].flatMap((side) => [box('#d0a860', [0.5, 0.13, 0.16], [side * 0.72, 1.6, 0], [0, 0, side * -0.35]), box('#d0a860', [0.13, 0.55, 0.16], [side * 0.93, 1.32, 0], [0, 0, side * 0.12])]),
    glow(gem('#e8f8ff', [0.24, 0.32, 0.24], [0, 2.2, 0])),
  ])
