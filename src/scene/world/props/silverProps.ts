import { ball, box, buildProp, cone, gem, glow, hoop, rock, tube, type Triple } from '../parts'

const silver = '#b9c2e8'
const steel = '#6e76a8'
const night = '#2a2c52'
const white = '#e8ecff'
const pink = '#ff8ad8'

const facetsOfBall = (radius: number, [x, y, z]: Triple) =>
  [-2, -1, 0, 1, 2].flatMap((row) => {
    const lift = (row / 2.7) * (Math.PI / 2)
    const count = Math.round(12 * Math.cos(lift))
    return Array.from({ length: count }, (_, index) => {
      const angle = ((index + (row % 2) / 2) / count) * Math.PI * 2
      const at: Triple = [x + Math.sin(angle) * Math.cos(lift) * radius, y + Math.sin(lift) * radius, z + Math.cos(angle) * Math.cos(lift) * radius]
      const tile = box((index + row) % 5 ? (index % 2 ? silver : steel) : white, [radius * 0.38, radius * 0.34, radius * 0.1], at, [-lift, angle, 0])
      return (index + row * 2) % 5 ? tile : glow(tile)
    })
  })

export const mirrorBall = () =>
  buildProp([
    tube(night, 0.45, 0.65, 0.3, [0, 0.15, 0]),
    tube(steel, 0.12, 0.16, 2.4, [0, 1.3, 0]),
    ball(night, [0.82, 0.82, 0.82], [0, 3.2, 0]),
    ...facetsOfBall(0.92, [0, 3.2, 0]),
  ])

export const hangingBall = () =>
  buildProp([
    ...[-4.6, 4.6].flatMap((x) => [tube(steel, 0.22, 0.4, 9.5, [x, 4.75, 0]), glow(tube(pink, 0.3, 0.3, 0.2, [x, 7.5, 0])), rock(night, [0.9, 0.5, 0.9], [x, 0.2, 0])]),
    box(steel, [9.6, 0.3, 0.3], [0, 9.4, 0]),
    tube(silver, 0.05, 0.05, 1.4, [0, 8.6, 0]),
    ball(night, [2.2, 2.2, 2.2], [0, 5.8, 0]),
    ...facetsOfBall(2.4, [0, 5.8, 0]),
  ])

export const speakerStack = () =>
  buildProp([
    box(night, [1.7, 1.5, 1.1], [0, 0.75, 0]),
    box('#343866', [1.3, 1.1, 0.9], [0, 2.05, 0]),
    box(steel, [1.76, 0.1, 1.16], [0, 1.5, 0]),
    ...[[0.75, 0.52], [2.05, 0.38]].flatMap(([height, radius]) => [
      tube(steel, radius, radius, 0.1, [0, height, height < 1 ? 0.58 : 0.48], [Math.PI / 2, 0, 0], 8),
      glow(hoop(pink, radius * 0.7, 0.05, Math.PI * 2, [0, height, height < 1 ? 0.66 : 0.56])),
      cone(silver, radius * 0.35, 0.2, [0, height, height < 1 ? 0.7 : 0.6], [Math.PI / 2, 0, 0], 8),
    ]),
    glow(box(white, [1.1, 0.07, 0.07], [0, 2.66, 0.44])),
  ])

export const lightColumn = (hex: string) => () =>
  buildProp([
    tube(night, 0.5, 0.65, 0.35, [0, 0.17, 0], undefined, 6),
    ...[0.75, 1.55, 2.35].flatMap((height, index) => [
      glow(tube(index % 2 ? white : hex, 0.24, 0.24, 0.55, [0, height, 0])),
      tube(silver, 0.36, 0.36, 0.14, [0, height + 0.37, 0]),
    ]),
    glow(gem(hex, [0.3, 0.45, 0.3], [0, 3.3, 0])),
  ])

export const silverTopiary = () =>
  buildProp([
    tube(night, 0.6, 0.45, 0.6, [0, 0.3, 0], undefined, 8),
    tube(steel, 0.09, 0.09, 2.6, [0, 1.6, 0]),
    ...[[0.75, 1.15], [0.55, 2.2], [0.36, 3]].flatMap(([radius, height]) => [gem(silver, [radius, radius * 0.75, radius], [0, height, 0]), gem(white, [radius * 0.5, radius * 0.9, radius * 0.5], [0, height, 0], [0, 0.78, 0])]),
    glow(ball(pink, [0.14, 0.14, 0.14], [0, 3.45, 0])),
  ])

export const silverReeds = () =>
  buildProp([
    ...[[0, 0, 0.8], [0.2, 0.15, 0.55], [-0.2, 0.1, 0.62], [0.08, -0.2, 0.45]].map(([x, z, height]) => cone(silver, 0.07, height, [x, height / 2, z], [z * 0.8, 0, -x * 0.8], 3)),
    glow(gem(white, [0.07, 0.11, 0.07], [0, 0.88, 0])),
  ])

export const spangles = () =>
  buildProp([[0, 0, 0.16], [0.55, 0.3, 0.1], [-0.4, 0.45, 0.12], [0.15, -0.55, 0.09]].map(([x, z, radius], index) => glow(tube(index % 2 ? '#8a5a90' : '#8890c8', radius, radius, 0.02, [x, 0.02, z]))))

export const silverShards = () =>
  buildProp([
    rock('#484e84', [1.1, 0.7, 1], [0, 0.4, 0]),
    gem(steel, [0.5, 1.7, 0.5], [0, 1.6, 0], [0.1, 0.4, 0.15]),
    gem(silver, [0.34, 1.15, 0.34], [0.65, 1, 0.15], [0, 0, -0.45]),
    gem(silver, [0.3, 0.95, 0.3], [-0.6, 0.9, -0.1], [0.25, 0, 0.5]),
    glow(gem(white, [0.14, 0.45, 0.14], [0.2, 0.9, 0.7], [0.5, 0, -0.2])),
  ])

const glass = '#a8d0e8'

const coupe = ([x, y, z]: Triple) => [
  tube(glass, 0.16, 0.22, 0.06, [x, y, z], undefined, 4),
  tube(glass, 0.05, 0.05, 0.4, [x, y + 0.22, z], undefined, 4),
  tube(white, 0.4, 0.08, 0.3, [x, y + 0.56, z]),
  glow(tube('#ffc870', 0.34, 0.34, 0.04, [x, y + 0.72, z])),
]

export const champagneTower = () =>
  buildProp([
    tube(steel, 1, 1.15, 0.22, [0, 0.11, 0], undefined, 8),
    ...[0, 1, 2, 3].flatMap((index) => coupe([Math.cos(index * 1.571 + 0.785) * 0.68, 0.25, Math.sin(index * 1.571 + 0.785) * 0.68])),
    box(silver, [1.1, 0.06, 0.5], [0, 1.02, 0]),
    ...[-0.4, 0.4].flatMap((x) => coupe([x, 1.08, 0])),
    box(silver, [0.55, 0.06, 0.3], [0, 1.85, 0]),
    ...coupe([0, 1.91, 0]),
    ...[-1, 1].map((side) => glow(tube('#ffc870', 0.05, 0.05, 0.85, [side * 0.4, 2.2, 0], [0, 0, side * 0.95]))),
    ...[-1, 1].flatMap((side) => [-1, 1].map((end) => glow(tube('#ffc870', 0.04, 0.04, 0.95, [side * 0.44, 1.38, end * 0.24], [-end * 0.55, 0, side * 0.12])))),
    glow(gem(white, [0.12, 0.3, 0.12], [0, 2.95, 0])),
  ])
