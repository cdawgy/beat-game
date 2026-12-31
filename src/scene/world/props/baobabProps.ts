import { box, buildProp, cone, dome, gem, glow, rock, tube, type Part, type Triple } from '../parts'

const bark = '#80706a'
const barkDark = '#5a4a48'
const barkPale = '#968880'
const wood = '#3a2c30'
const stone = '#7d6c62'
const stoneDark = '#54443e'
const ochre = '#c89058'
const cream = '#c8bca4'
const slate = '#5a7088'
const lamp = '#ffa94d'
const fly = '#d8ff7a'

const flies = (places: Triple[]): Part[] => places.map((at) => glow(gem(fly, [0.07, 0.07, 0.07], at)))

const branches = (top: number, spread: number): Part[] =>
  [0.4, 1.7, 3, 4.3, 5.4].flatMap((angle, index) => {
    const x = Math.sin(angle) * spread
    const z = Math.cos(angle) * spread
    return [
      tube(barkDark, 0.1, 0.2, spread, [x * 0.65, top + 0.25, z * 0.65], [Math.cos(angle) * 0.9, 0, -Math.sin(angle) * 0.9], 5),
      cone(wood, 0.09, 0.55, [x * 1.1, top + 0.7 + (index % 2) * 0.15, z * 1.1], undefined, 4),
    ]
  })

export const baobabHouse = () =>
  buildProp([
    tube(bark, 1.45, 1.7, 1.1, [0, 0.55, 0], undefined, 9),
    tube(bark, 1.05, 1.45, 1.2, [0, 1.7, 0], undefined, 9),
    tube(barkPale, 0.75, 1.05, 0.7, [0, 2.65, 0], undefined, 9),
    dome(barkDark, 0.76, 0.45, [0, 2.98, 0]),
    ...branches(2.9, 0.85),
    box(wood, [0.85, 1.25, 0.2], [0, 0.65, 1.6], [-0.1, 0, 0]),
    glow(box(lamp, [0.55, 0.95, 0.06], [0, 0.57, 1.72], [-0.1, 0, 0])),
    box(wood, [0.07, 0.95, 0.04], [0, 0.57, 1.77], [-0.1, 0, 0]),
    box(cream, [1.1, 0.14, 0.3], [0, 1.36, 1.5]),
    glow(box(lamp, [0.28, 0.32, 0.08], [-0.6, 1.95, 1.1], [-0.2, -0.5, 0])),
    glow(box(lamp, [0.24, 0.28, 0.08], [0.95, 1.6, 0.8], [-0.2, 0.9, 0])),
    ...flies([[1.3, 2.4, 1], [-1.4, 1.8, 0.6], [0.4, 3.6, 0.4]]),
  ])

export const paintedRock = () =>
  buildProp([
    rock(stoneDark, [1.75, 0.6, 1.65], [0, 0.3, 0]),
    rock(stone, [1.25, 1.35, 1.15], [0, 1.1, 0], [0, 0.4, 0.1]),
    rock(stone, [0.65, 0.55, 0.7], [1.05, 0.75, 0.5]),
    ...[-0.55, 0, 0.55].map((x, index) => box(index % 2 ? cream : ochre, [0.28, 0.28, 0.08], [x, 1.25, 1.17 - Math.abs(x) * 0.2], [0, x * 0.5, Math.PI / 4])),
    box(slate, [1.3, 0.14, 0.08], [0, 0.85, 1.2], [0.15, 0, 0]),
    box(cream, [1, 0.1, 0.08], [0, 1.68, 0.95], [-0.45, 0, 0]),
    glow(gem(lamp, [0.16, 0.24, 0.16], [0.05, 2.45, 0])),
  ])

export const milestone = () =>
  buildProp([
    rock(stoneDark, [0.8, 0.28, 0.75], [0, 0.1, 0]),
    tube(stone, 0.45, 0.6, 1, [0, 0.65, 0], undefined, 7),
    dome(cream, 0.46, 0.8, [0, 1.14, 0]),
    tube(ochre, 0.53, 0.55, 0.16, [0, 0.72, 0], undefined, 7),
    tube(slate, 0.57, 0.59, 0.1, [0, 0.4, 0], undefined, 7),
    box(wood, [0.18, 0.18, 0.06], [0, 0.93, 0.5], [0, 0, Math.PI / 4]),
  ])

export const roadDrum = () =>
  buildProp([
    tube(wood, 0.45, 0.3, 0.55, [0, 0.28, 0], undefined, 8),
    tube(ochre, 0.68, 0.45, 0.55, [0, 0.82, 0], undefined, 8),
    tube(cream, 0.7, 0.7, 0.08, [0, 1.13, 0], undefined, 8),
    tube(slate, 0.71, 0.71, 0.1, [0, 1.02, 0], undefined, 8),
    ...[0, 1.26, 2.52, 3.77, 5.03].map((angle) => box(cream, [0.06, 0.55, 0.06], [Math.sin(angle) * 0.57, 0.8, Math.cos(angle) * 0.57], [Math.cos(angle) * 0.3, 0, -Math.sin(angle) * 0.3])),
  ])

export const dryBrush = () =>
  buildProp([
    ...[[0, 0], [0.5, 0.9], [-0.5, 2.1], [0.45, -1.2], [-0.4, -2.3]].map(([lean, turn]) => cone(stone, 0.06, 0.75, [Math.sin(turn) * 0.2, 0.34, Math.cos(turn) * 0.2], [Math.cos(turn) * lean, 0, -Math.sin(turn) * lean], 4)),
    rock(stoneDark, [0.2, 0.1, 0.2], [0.3, 0.06, 0.25]),
  ])

export const fireflyPost = () =>
  buildProp([
    tube(wood, 0.07, 0.11, 1.5, [0, 0.75, 0], [0, 0, 0.06], 5),
    box(barkDark, [0.6, 0.1, 0.1], [0.12, 1.48, 0]),
    glow(gem(lamp, [0.16, 0.22, 0.16], [0.36, 1.2, 0])),
    box(wood, [0.34, 0.06, 0.34], [0.36, 1.42, 0]),
    ...flies([[-0.45, 1.3, 0.2], [0.55, 1.85, -0.25], [0.1, 2.15, 0.35]]),
  ])

export const baobabFar = () =>
  buildProp([
    tube(barkDark, 0.9, 1.15, 1.6, [0, 0.8, 0], undefined, 8),
    tube(bark, 0.6, 0.9, 1.3, [0, 2.2, 0], undefined, 8),
    dome(barkDark, 0.62, 0.4, [0, 2.84, 0]),
    ...branches(2.7, 0.9),
    glow(box(lamp, [0.22, 0.3, 0.08], [0, 1.1, 1.05])),
    ...flies([[0.9, 3.4, 0.5], [-1.1, 2.6, 0.7]]),
  ])

export const redEarthRise = () =>
  buildProp([
    tube(stoneDark, 1.3, 1.75, 1, [0, 0.5, 0], undefined, 7),
    tube(stone, 0.9, 1.35, 0.8, [0.1, 1.35, 0], [0, 0.6, 0], 7),
    rock(barkPale, [0.6, 0.35, 0.6], [0.1, 1.85, 0]),
    box(cream, [0.5, 0.1, 0.1], [0, 1.2, 1.3], [-0.45, 0, 0]),
  ])

export const dryGourd = () =>
  buildProp([
    rock(stoneDark, [0.95, 0.18, 0.95], [0, 0.04, 0]),
    tube(ochre, 0.95, 0.65, 0.55, [0, 0.34, 0], undefined, 9),
    tube(ochre, 0.5, 0.95, 0.65, [0, 0.93, 0], undefined, 9),
    tube(ochre, 0.32, 0.45, 0.35, [0, 1.42, 0], undefined, 8),
    tube(cream, 0.42, 0.32, 0.22, [0, 1.7, 0], undefined, 8),
    tube(wood, 0.99, 0.99, 0.12, [0, 0.64, 0], undefined, 9),
    glow(tube(lamp, 0.52, 0.56, 0.07, [0, 1.26, 0], undefined, 8)),
    ...[-0.6, 0.6].map((x) => box(cream, [0.14, 0.14, 0.08], [x, 0.9, 0.62], [0, x, Math.PI / 4])),
  ])
