import { ball, box, buildProp, cone, dome, gem, glow, hoop, rock, tube } from '../parts'

const bloom = (x: number, y: number, z: number, size: number) => [
  rock('#d81c98', [size, size * 0.6, size], [x, y, z]),
  rock('#ff58c4', [size * 0.65, size * 0.55, size * 0.65], [x, y + size * 0.4, z], [0, 0.7, 0]),
  glow(gem('#ffb0e8', [size * 0.25, size * 0.3, size * 0.25], [x, y + size * 0.85, z])),
]

export const thornRose = () =>
  buildProp([
    tube('#3a6a1c', 0.1, 0.18, 2.2, [0, 1.1, 0], [0, 0, 0.14]),
    tube('#3a6a1c', 0.07, 0.11, 1.4, [0.45, 1.3, 0.1], [0, 0, -0.75]),
    ...bloom(-0.2, 2.35, 0, 0.55),
    ...bloom(0.95, 1.85, 0.1, 0.34),
    ...[0.6, 1.1, 1.6].map((y, thorn) => cone('#c8ff40', 0.07, 0.35, [thorn % 2 ? 0.22 : -0.22, y, 0], [0, 0, thorn % 2 ? -1.6 : 1.6], 4)),
    cone('#57901e', 0.5, 0.12, [-0.4, 0.9, 0.2], [0.3, 0, 0.5], 4),
  ])

export const briarHedge = () =>
  buildProp([
    rock('#20301c', [1.3, 0.9, 0.9], [0, 0.8, 0]),
    rock('#2c4420', [0.9, 0.7, 0.8], [0.8, 1.3, 0.1], [0.3, 0.5, 0.2]),
    rock('#2c4420', [0.8, 0.65, 0.7], [-0.8, 1.2, -0.1], [0.2, 1.2, 0.4]),
    ...[-1.1, -0.4, 0.3, 1].map((x, spine) => cone('#b4f02c', 0.09, 0.8, [x, 1.9 - (spine % 2) * 0.25, 0.2], [(spine % 2) * 0.5 - 0.2, 0, -x * 0.4], 4)),
    ...bloom(0.5, 1.75, 0.6, 0.24),
    ...bloom(-0.7, 1.35, 0.7, 0.2),
  ])

export const trellisGate = () =>
  buildProp([
    box('#6a3c8c', [0.3, 3.4, 0.3], [-1.6, 1.7, 0]),
    box('#6a3c8c', [0.3, 3.4, 0.3], [1.6, 1.7, 0]),
    hoop('#8a54ac', 1.6, 0.16, Math.PI, [0, 3.4, 0]),
    hoop('#4c7a20', 1.6, 0.08, Math.PI, [0, 3.45, 0.2]),
    ...bloom(-1.2, 4.45, 0.15, 0.26),
    ...bloom(0, 5.05, 0.15, 0.34),
    ...bloom(1.2, 4.45, 0.15, 0.26),
  ])

export const venomUrn = () =>
  buildProp([
    tube('#4a2a68', 0.5, 0.7, 0.4, [0, 0.2, 0], undefined, 7),
    tube('#6a3c8c', 0.95, 0.5, 0.9, [0, 0.85, 0], undefined, 7),
    hoop('#8a54ac', 0.95, 0.12, Math.PI * 2, [0, 1.3, 0], [Math.PI / 2, 0, 0]),
    glow(tube('#a8f020', 0.82, 0.82, 0.08, [0, 1.33, 0], undefined, 7)),
    glow(ball('#d8ff60', [0.18, 0.18, 0.18], [0.25, 1.45, 0.1])),
    glow(box('#a8f020', [0.14, 0.9, 0.08], [0.82, 0.85, 0.2], [0, 1.3, 0.35])),
  ])

export const pitcherPlant = () =>
  buildProp([
    tube('#7ab020', 0.5, 0.2, 1.5, [0, 0.75, 0], [0, 0, -0.18]),
    hoop('#e02ca0', 0.5, 0.11, Math.PI * 2, [0.14, 1.5, 0], [Math.PI / 2, 0, -0.18]),
    glow(tube('#c8ff40', 0.4, 0.4, 0.05, [0.13, 1.46, 0], [0, 0, -0.18])),
    cone('#57901e', 0.5, 0.9, [-0.45, 2, 0], [0, 0, 1], 4),
    cone('#57901e', 0.25, 1.2, [-0.7, 0.3, 0.3], [0.4, 0, 1.1], 4),
  ])

export const glowSpores = () =>
  buildProp([
    ...[[0, 0.5, 0], [0.5, 0.35, 0.3], [-0.4, 0.3, -0.2]].flatMap(([x, y, z]) => [tube('#4c7a20', 0.04, 0.06, y, [x, y / 2, z]), glow(gem('#ff70d0', [0.13, 0.16, 0.13], [x, y + 0.1, z]))]),
    dome('#2c4420', 0.6, 0.35, [0, 0, 0]),
  ])
