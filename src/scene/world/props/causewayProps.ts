import { box, buildProp, cone, gem, glow, rock, tube, type Part } from '../parts'

const stone = '#4a5186'
const stoneDark = '#2a2f5c'
const stoneLit = '#6c76aa'
const rime = '#8492bc'
const ice = '#4a76a6'
const iceLit = '#6e9cc4'
const tar = '#241e36'
const rust = '#6a4a66'
const pink = '#ff7ae0'
const cyan = '#5ae8ff'

export const milestone = () =>
  buildProp([
    rock(stoneDark, [0.55, 0.16, 0.55], [0, 0.08, 0]),
    tube(stoneLit, 0.22, 0.3, 1.25, [0, 0.72, 0], [0, 0, 0.07], 6),
    cone(rime, 0.3, 0.38, [-0.1, 1.52, 0], [0, 0, 0.07], 6),
    glow(box(cyan, [0.09, 0.7, 0.05], [-0.04, 0.8, 0.25], [0, 0, 0.07])),
  ])

export const seaBuoy = () =>
  buildProp([
    rock(iceLit, [0.8, 0.14, 0.8], [0, 0.04, 0]),
    tube(rust, 0.3, 0.52, 0.7, [0.05, 0.42, 0], [0.18, 0, 0.22], 7),
    ...[-0.22, 0.22].map((x) => box(tar, [0.07, 0.75, 0.07], [x - 0.2, 1.05, 0.12], [0.18, 0, 0.22])),
    box(tar, [0.56, 0.07, 0.3], [-0.3, 1.42, 0.18], [0.18, 0, 0.22]),
    glow(gem(cyan, [0.13, 0.18, 0.13], [-0.34, 1.62, 0.22])),
  ])

export const wreckedBoat = () =>
  buildProp([
    box(tar, [2.6, 0.7, 2.1], [0, 0.4, 0], [0, 0, 0.1]),
    ...[-1.05, 1.05].map((z) => box(rust, [2.8, 0.45, 0.22], [0, 0.85, z], [z * -0.16, 0, 0.1])),
    cone(tar, 1.05, 1.1, [1.75, 0.8, 0], [0, 0, -Math.PI / 2 + 0.22], 4),
    box(stoneDark, [1.1, 0.75, 1.2], [-0.65, 1.15, 0], [0, 0, 0.1]),
    box(rime, [1.25, 0.14, 1.35], [-0.7, 1.58, 0], [0, 0, 0.1]),
    tube(rust, 0.1, 0.13, 3, [0.45, 2.1, 0], [0, 0, -0.28], 5),
    box(rust, [1.5, 0.09, 0.09], [0.75, 2.85, 0], [0, 0, -0.28]),
    ...[-0.5, 0, 0.5].map((x) => cone(iceLit, 0.07, 0.45, [x + 0.75, 2.55 - x * 0.25, 0], [Math.PI, 0, 0], 4)),
    glow(box(pink, [0.34, 0.26, 0.05], [-0.65, 1.2, 0.63])),
    ...[-1.3, -0.3, 1.1].map((x) => rock(ice, [0.6, 0.25, 0.45], [x, 0.1, 1.2])),
  ])

export const seaRocks = () =>
  buildProp([
    rock(stoneDark, [1.6, 0.85, 1.45], [0, 0.55, 0]),
    rock(stone, [1, 0.8, 0.9], [0.55, 1.15, 0.25], [0.4, 0.6, 0]),
    rock(stoneDark, [0.7, 0.9, 0.7], [-0.75, 1.1, -0.3], [0, 1.1, 0.3]),
    rock(rime, [0.8, 0.22, 0.75], [0.6, 1.85, 0.22]),
    rock(rime, [0.55, 0.18, 0.55], [-0.78, 1.92, -0.3]),
    ...[-1.1, -0.2, 0.7].map((x, index) => cone(iceLit, 0.16, 0.6 + index * 0.12, [x, 0.55, 1.35], [Math.PI, 0, 0], 4)),
  ])

export const iceFloe = () =>
  buildProp([
    box(ice, [1.7, 0.22, 1.2], [-0.1, 0.18, 0], [0.12, 0.3, 0.26]),
    box(iceLit, [1.1, 0.18, 0.9], [0.55, 0.32, 0.35], [-0.2, 0.9, -0.36]),
    box(ice, [0.7, 0.16, 0.8], [-0.7, 0.35, -0.4], [0.3, 0.1, -0.5]),
    cone(iceLit, 0.22, 0.75, [0.1, 0.55, -0.35], [0.1, 0, -0.25], 4),
  ])

export const seaWall = () =>
  buildProp([
    box(stoneDark, [2.45, 0.7, 0.8], [0, 0.35, 0]),
    ...[-0.8, 0, 0.8].map((x, index) => box(index % 2 ? stoneLit : stone, [0.72, 0.36, 0.9], [x, 0.88, 0], [0, x * 0.06, 0])),
    box(rime, [2.3, 0.1, 0.5], [0, 1.1, -0.1]),
    ...[-0.9, -0.35, 0.3, 0.95].map((x, index) => cone(iceLit, 0.09, 0.35 + (index % 2) * 0.22, [x, 0.55, 0.47], [Math.PI, 0, 0], 4)),
    glow(box(cyan, [1.5, 0.07, 0.04], [0, 0.6, 0.42])),
  ])

export const causewayPost = () =>
  buildProp([
    box(stoneDark, [0.7, 0.35, 0.7], [0, 0.17, 0]),
    tube(stone, 0.17, 0.26, 1.7, [0, 1.2, 0], undefined, 6),
    box(rime, [0.5, 0.12, 0.5], [0, 2.08, 0]),
    glow(gem(pink, [0.14, 0.34, 0.14], [0, 2.5, 0])),
    glow(box(cyan, [0.45, 0.08, 0.45], [0, 1.55, 0])),
  ])

export const oldArchPier = () =>
  buildProp([
    box(stoneDark, [1.9, 3.2, 1.7], [0, 1.6, 0]),
    box(stone, [2.2, 0.35, 2], [0, 3.35, 0]),
    box(stone, [1.5, 0.7, 1.3], [0.2, 3.85, 0]),
    box(stoneDark, [1.5, 0.5, 1.2], [1.3, 4.1, 0], [0, 0, -0.45]),
    box(rime, [1.6, 0.18, 1.4], [0.1, 4.3, 0]),
    glow(box(pink, [0.22, 0.9, 0.05], [-0.35, 2.2, 0.87])),
    glow(box(pink, [0.22, 0.9, 0.05], [0.35, 2.2, 0.87])),
  ])

export const barredMoon = () =>
  buildProp(
    Array.from({ length: 9 }, (_, index): Part => {
      const y = index * 1.05 + 0.6
      const half = Math.sqrt(Math.max(0, 25 - (y - 4.8) ** 2))
      return glow(box(['#7a3c78', '#8a447c', '#9a4c80', '#a85482', '#a85482', '#90609c', '#7066a8', '#5870ac', '#4878ac'][index], [half * 2, 0.55 + index * 0.04, 0.2], [0, y, 0]))
    }),
  )

export const snowLantern = () =>
  buildProp([
    ...[
      [8, 0.82, 0.22, '#7e90bc'],
      [7, 0.66, 0.6, '#8c9cc4'],
      [5, 0.45, 0.95, '#7e90bc'],
    ].flatMap(([count, radius, y, hex]) =>
      Array.from({ length: count as number }, (_, index) => {
        const angle = ((index + 0.5) / (count as number)) * Math.PI * 2
        return index ? [box(hex as string, [0.48, 0.34, 0.3], [Math.sin(angle) * (radius as number), y as number, Math.cos(angle) * (radius as number)], [0, angle, 0])] : []
      }).flat(),
    ),
    glow(gem('#ffc070', [0.34, 0.45, 0.34], [0, 0.55, 0])),
    glow(gem('#ffe0a0', [0.14, 0.24, 0.14], [0, 1.4, 0])),
    box('#7a4a3c', [0.55, 0.08, 0.55], [0, 1.16, 0], [0, 0.6, 0]),
  ])
