import { ball, box, buildProp, cone, gem, glow, hoop, rock, tube, type Triple } from '../parts'

const thorn = '#8466b8'
const bark = '#66519c'
const obsidian = '#4a3a7c'
const violet = '#b57bff'
const cyan = '#7de8ff'
const pale = '#e4d8ff'
const rose = '#f0d0ff'

export const thornThrone = () =>
  buildProp([
    box(obsidian, [1.8, 0.35, 1.6], [0, 0.17, 0]),
    box(thorn, [1.2, 0.7, 1.1], [0, 0.7, 0]),
    box(bark, [1.2, 2.4, 0.3], [0, 2.1, -0.55]),
    ...[-0.75, 0.75].flatMap((x) => [
      tube(thorn, 0.12, 0.2, 1.5, [x, 0.95, 0.4]),
      tube(thorn, 0.12, 0.22, 3.2, [x, 1.75, -0.55], [0, 0, -x * 0.12]),
      cone(violet, 0.14, 0.9, [x * 1.35, 3.7, -0.55], [0, 0, -x * 0.5], 4),
      cone(thorn, 0.1, 0.6, [x * 1.45, 2.3, -0.55], [0, 0, -x * 1.6], 3),
    ]),
    cone(bark, 0.22, 1.3, [0, 3.9, -0.55], undefined, 4),
    glow(gem(cyan, [0.24, 0.36, 0.14], [0, 2.7, -0.38])),
  ])

export const thornSpire = () =>
  buildProp([
    cone(bark, 0.55, 4.2, [0, 2.1, 0], [0.04, 0, 0.1], 5),
    cone(thorn, 0.35, 2.8, [0.45, 1.4, 0.2], [0.15, 0, -0.4], 4),
    cone(thorn, 0.3, 2.2, [-0.5, 1.1, -0.2], [-0.2, 0, 0.55], 4),
    ...[[-0.3, 2.4, 1.2], [0.35, 3, -1.1], [-0.15, 3.5, 0.9]].map(([x, y, lean]) => cone(violet, 0.09, 0.7, [x, y, 0], [0, 0, lean], 3)),
    glow(gem(cyan, [0.11, 0.2, 0.11], [-0.2, 4.35, 0])),
    rock(obsidian, [0.9, 0.35, 0.9], [0, 0.15, 0]),
  ])

export const violetMoon = () =>
  buildProp([
    tube(thorn, 0.15, 0.6, 5, [0, 2.5, 0], [0, 0, 0.08]),
    hoop(thorn, 3, 0.3, Math.PI * 1.1, [0, 7.8, -0.3], [0, 0, Math.PI * 0.95]),
    glow(ball('#8a58e0', [2.5, 2.5, 0.8], [0, 7.8, 0])),
    glow(ball(violet, [1.9, 1.9, 0.9], [-0.35, 8.1, 0.25])),
    glow(ball(pale, [0.55, 0.55, 0.45], [-0.8, 8.7, 0.9])),
    ball('#5a3aa0', [0.5, 0.4, 0.3], [0.9, 7.1, 0.75]),
  ])

export const glassShards = () =>
  buildProp([
    gem('#6a56a8', [0.5, 1.3, 0.25], [0, 0.9, 0], [0.1, 0.3, 0.2]),
    gem('#8a72cc', [0.32, 0.85, 0.18], [0.55, 0.55, 0.15], [0, -0.3, -0.45]),
    gem(obsidian, [0.3, 0.7, 0.18], [-0.5, 0.5, -0.1], [0.2, 0.5, 0.55]),
    glow(gem(violet, [0.08, 0.3, 0.08], [0.15, 0.6, 0.4], [0.5, 0, -0.2])),
    rock(obsidian, [0.75, 0.2, 0.75], [0, 0.08, 0]),
  ])

export const fallenPetals = () =>
  buildProp([[0, 0, 0.17], [0.45, 0.3, 0.12], [-0.4, 0.35, 0.13], [0.15, -0.45, 0.1]].map(([x, z, size], index) => gem(index % 2 ? '#a878d8' : '#d8a8f0', [size, 0.03, size * 1.6], [x, 0.04, z], [0, index * 1.4, 0])))

export const thornVines = () =>
  buildProp([
    hoop(thorn, 1, 0.14, Math.PI, [0, -0.15, 0]),
    hoop(bark, 0.65, 0.11, Math.PI, [0.8, -0.1, 0.45], [0, 1.2, 0]),
    ...[[-0.7, 0.75, 0.6], [0, 0.95, 0], [0.7, 0.72, -0.6]].map(([x, y, lean]) => cone(violet, 0.09, 0.45, [x, y, 0], [0, 0, lean], 3)),
  ])

const bloom = ([x, y, z]: Triple, size: number) => [
  ...[0, 1, 2, 3, 4].map((index) => cone('#6a4a8c', size * 0.55, size, [x + Math.cos(index * 1.256) * size * 0.6, y, z + Math.sin(index * 1.256) * size * 0.6], [Math.sin(index * 1.256) * 0.9, 0, -Math.cos(index * 1.256) * 0.9], 3)),
  cone('#4a3068', size * 0.5, size * 0.8, [x, y + size * 0.2, z], undefined, 5),
  glow(gem(rose, [size * 0.24, size * 0.3, size * 0.24], [x, y + size * 0.65, z])),
  hoop(violet, size * 0.62, 0.035, Math.PI * 2, [x, y + size * 0.32, z], [Math.PI / 2, 0, 0]),
]

export const roseBush = () =>
  buildProp([
    tube('#9a92c0', 0.8, 0.65, 0.35, [0, 0.17, 0], undefined, 8),
    ball('#3f8a68', [0.95, 0.75, 0.95], [0, 0.95, 0]),
    ball('#54a47e', [0.6, 0.55, 0.6], [0.35, 1.5, -0.1]),
    ...bloom([-0.55, 1.6, 0.35], 0.42),
    ...bloom([0.55, 1.85, 0.2], 0.38),
    ...bloom([0, 2.05, -0.35], 0.45),
  ])
