import { box, buildProp, cone, gem, glow, rock, tube, type Part, type Triple } from '../parts'

const stone = '#5c5670'
const stoneDark = '#3a3548'
const stonePale = '#787290'
const grass = '#4c6c36'
const grassLight = '#66863f'
const wood = '#6e4e40'
const amber = '#ffb84d'
const mint = '#7df0d0'
const rose = '#c870ac'
const cloud = '#868a92'
const straw = '#b08a48'

const flag = ([x, y, z]: Triple, hex: string, lean = 0): Part => cone(hex, 0.22, 0.42, [x, y - 0.2, z], [Math.PI, lean, 0], 3)

const flagLine = (from: Triple, to: Triple): Part[] => {
  const length = Math.hypot(to[0] - from[0], to[2] - from[2])
  const turn = Math.atan2(-(to[2] - from[2]), to[0] - from[0])
  return [
    box(straw, [length, 0.04, 0.04], [(from[0] + to[0]) / 2, (from[1] + to[1]) / 2, (from[2] + to[2]) / 2], [0, turn, 0]),
    ...[0.2, 0.4, 0.6, 0.8].map((along, index) => glow(flag([from[0] + (to[0] - from[0]) * along, from[1] + (to[1] - from[1]) * along, from[2] + (to[2] - from[2]) * along], [amber, mint, rose, amber][index], turn))),
  ]
}

const course = (width: number, y: number, z: number, hex: string): Part[] =>
  [-1, 0, 1].map((column) => box(column ? hex : stonePale, [width / 3 - 0.06, 0.42, 0.3], [column * (width / 3), y, z], [0, column * 0.05, 0]))

export const terraceStep = () =>
  buildProp([
    box(stoneDark, [2.5, 0.9, 2.3], [0, 0.45, -0.1]),
    ...course(2.6, 0.22, 1.05, stone),
    ...course(2.4, 0.68, 1.08, stone),
    box(grass, [2.7, 0.22, 2.5], [0, 1.02, -0.1]),
    box(stoneDark, [1.8, 0.8, 1.4], [-0.25, 1.5, -0.5]),
    ...course(1.85, 1.5, 0.2, stone),
    box(grassLight, [2, 0.2, 1.6], [-0.25, 1.98, -0.5]),
    ...[-0.9, 0.2, 0.9].map((x) => cone(grassLight, 0.12, 0.4, [x, 1.3, 0.8], undefined, 4)),
    glow(box(amber, [0.3, 0.4, 0.05], [0.95, 0.68, 1.26])),
  ])

export const flagCairn = () =>
  buildProp([
    rock(stone, [1.5, 0.7, 1.5], [0, 0.4, 0]),
    rock(stonePale, [1.05, 0.55, 1], [0.1, 1.15, 0], [0, 0.8, 0]),
    rock(stoneDark, [0.65, 0.45, 0.65], [-0.05, 1.75, 0.05], [0, 0.3, 0]),
    tube(wood, 0.07, 0.09, 2.2, [0, 2.9, 0], undefined, 5),
    glow(gem(amber, [0.14, 0.22, 0.14], [0, 4.15, 0])),
    ...flagLine([0, 3.9, 0], [1.45, 0.8, 0.7]),
    ...flagLine([0, 3.9, 0], [-1.45, 0.8, 0.6]),
    ...flagLine([0, 3.9, 0], [0.2, 0.8, -1.55]),
  ])

export const flagPosts = () =>
  buildProp([
    rock(stoneDark, [0.75, 0.25, 0.65], [0, 0.08, 0]),
    box(stone, [1.15, 0.45, 0.34], [0, 0.22, 0]),
    box(stonePale, [1.2, 0.12, 0.4], [0, 0.5, 0]),
    ...[-0.5, 0.5].flatMap((x, index) => [tube(wood, 0.06, 0.08, 1.6 - index * 0.2, [x, 0.8 - index * 0.1, 0], undefined, 5), glow(gem(index ? mint : amber, [0.1, 0.15, 0.1], [x, 1.72 - index * 0.2, 0]))]),
    ...flagLine([-0.5, 1.55, 0], [0.5, 1.35, 0]),
  ])

export const trough = () =>
  buildProp([
    ...[-0.5, 0.5].map((x) => box(stoneDark, [0.3, 0.35, 0.8], [x, 0.18, 0])),
    box(stone, [1.5, 0.3, 0.85], [0, 0.48, 0]),
    ...[-0.4, 0.4].map((z) => box(stonePale, [1.5, 0.22, 0.12], [0, 0.72, z])),
    ...[-0.72, 0.72].map((x) => box(stonePale, [0.12, 0.22, 0.85], [x, 0.72, 0])),
    box('#3f8a86', [1.3, 0.04, 0.66], [0, 0.66, 0]),
    glow(gem(mint, [0.07, 0.03, 0.07], [-0.3, 0.71, 0.1])),
  ])

export const tussock = () =>
  buildProp([
    ...[[0, 0, 0.5], [-0.3, 0.2, 0.35], [0.28, -0.15, 0.4], [0.1, 0.3, 0.28], [-0.2, -0.25, 0.3]].map(([x, z, height]) => cone(x > 0 ? grassLight : grass, 0.13, height, [x, height / 2, z], [z * 0.6, 0, -x * 0.6], 4)),
    glow(gem(amber, [0.07, 0.05, 0.07], [0.3, 0.45, 0.2])),
    glow(gem(rose, [0.06, 0.04, 0.06], [-0.32, 0.3, -0.05])),
  ])

export const dryWall = () =>
  buildProp([
    box(stoneDark, [2.4, 0.9, 0.55], [0, 0.45, 0]),
    ...course(2.35, 0.25, 0.28, stone),
    ...course(2.2, 0.72, 0.28, stone),
    ...[-0.9, -0.3, 0.3, 0.9].map((x, index) => rock(index % 2 ? stone : stonePale, [0.33, 0.22, 0.34], [x, 1.08, 0])),
    box(grass, [2.4, 0.1, 0.3], [0, 0.05, 0.45]),
    tube(wood, 0.05, 0.06, 0.8, [1.1, 1.4, 0], undefined, 5),
    glow(flag([0.92, 1.8, 0], mint)),
  ])

export const thinCloud = () =>
  buildProp([
    rock(stoneDark, [0.9, 0.6, 0.9], [0, 0.25, 0]),
    ...[[-0.7, 1.35, 0.2, 0.75], [0, 1.5, 0, 0.95], [0.75, 1.32, -0.15, 0.65]].map(([x, y, z, size]) => rock(cloud, [size, size * 0.34, size * 0.6], [x, y, z])),
  ])

export const peakRock = () =>
  buildProp([
    cone(stoneDark, 1.5, 2.6, [0, 1.3, 0], undefined, 6),
    cone(stone, 0.95, 2, [0.75, 1, 0.45], [0.1, 0.6, -0.12], 5),
    cone(grass, 1.62, 0.7, [0, 0.35, 0], [0, 0.5, 0], 6),
    cone(cloud, 0.55, 0.95, [0, 2.45, 0], undefined, 6),
  ])

export const wovenBasket = () =>
  buildProp([
    tube(straw, 1, 0.55, 1.1, [0, 0.58, 0], undefined, 9),
    ...[[0.3, 0.68, amber], [0.62, 0.8, mint], [0.94, 0.94, rose]].map(([y, radius, hex]) => glow(tube(hex as string, (radius as number) + 0.02, radius as number, 0.1, [0, y as number, 0], undefined, 9))),
    tube('#d4b060', 1.08, 1.08, 0.14, [0, 1.18, 0], undefined, 9),
    cone('#8a6834', 0.68, 0.55, [0, 1.62, -0.2], [-0.35, 0, 0], 9),
    tube('#c88c30', 0.82, 0.82, 0.05, [0, 1.27, 0], undefined, 9),
    glow(gem('#fff0a0', [0.22, 0.34, 0.22], [0, 2.15, 0])),
    ...[-1, 1].map((side) => box('#d4b060', [0.16, 0.45, 0.4], [side * 1.08, 0.95, 0], [0, 0, side * -0.3])),
  ])
