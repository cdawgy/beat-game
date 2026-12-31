import { ball, box, buildProp, cone, gem, glow, hoop, rock, tube, type Part } from '../parts'

const mustard = '#e8b030'
const plum = '#7c3880'
const cream = '#f0dcb0'
const wood = '#8c6034'

export const stripedTent = () =>
  buildProp([
    ...Array.from({ length: 8 }, (_, index): Part => tube(index % 2 ? mustard : plum, 1.5, 1.6, 1.5, [0, 0.75, 0], [0, (index / 8) * Math.PI * 2, 0], 3)),
    tube(cream, 1.55, 1.55, 1.4, [0, 0.72, 0], undefined, 8),
    ...[0, 1, 2, 3].map((index) => box(index % 2 ? mustard : plum, [0.6, 1.4, 0.1], [Math.sin((index * Math.PI) / 2) * 1.53, 0.72, Math.cos((index * Math.PI) / 2) * 1.53], [0, (index * Math.PI) / 2, 0])),
    cone(plum, 1.95, 1.6, [0, 2.25, 0], undefined, 8),
    cone(mustard, 1.1, 1, [0, 2.9, 0], undefined, 8),
    tube(wood, 0.06, 0.06, 0.8, [0, 3.7, 0]),
    box(mustard, [0.6, 0.35, 0.05], [0.33, 3.9, 0]),
  ])

export const bigWheel = () =>
  buildProp([
    hoop(mustard, 3, 0.16, Math.PI * 2, [0, 3.6, 0]),
    hoop(plum, 2.3, 0.1, Math.PI * 2, [0, 3.6, 0]),
    ...[0, 1, 2, 3].map((index) => box(cream, [6, 0.12, 0.12], [0, 3.6, 0], [0, 0, (index * Math.PI) / 4])),
    ...Array.from({ length: 8 }, (_, index) => box(index % 2 ? plum : mustard, [0.7, 0.6, 0.6], [Math.sin((index * Math.PI) / 4) * 3, 3.3 + Math.cos((index * Math.PI) / 4) * 3, 0])),
    ...[-1, 1].map((side) => box(wood, [0.3, 4, 0.4], [side * 1.1, 1.8, 0.45], [0, 0, side * 0.3])),
    glow(gem('#ffe070', [0.3, 0.3, 0.3], [0, 3.6, 0.25])),
  ])

export const buntingPoles = () =>
  buildProp([
    ...[-1.6, 1.6].flatMap((x) => [tube(wood, 0.1, 0.13, 3, [x, 1.5, 0]), glow(ball('#ffd860', [0.18, 0.18, 0.18], [x, 3.1, 0]))]),
    ...[-1.15, -0.55, 0.05, 0.65, 1.2].map((x, index) => cone(index % 2 ? mustard : cream, 0.24, 0.55, [x, 2.45 - (1 - Math.abs(x) / 1.6) * 0.35, 0], [Math.PI, 0, 0], 3)),
    box('#c8b088', [3.2, 0.05, 0.05], [0, 2.6, 0]),
  ])

export const fairBooth = () =>
  buildProp([
    box(wood, [2.4, 1.1, 0.9], [0, 0.55, 0]),
    box(cream, [2.5, 0.15, 1.1], [0, 1.18, 0]),
    ...[-1.1, 1.1].map((x) => tube(wood, 0.08, 0.08, 1.6, [x, 1.9, 0])),
    ...[-0.96, -0.48, 0, 0.48, 0.96].map((x, index) => box(index % 2 ? plum : mustard, [0.48, 0.14, 1.5], [x, 2.85, 0.1], [0.28, 0, 0])),
    ball(mustard, [0.22, 0.22, 0.22], [-0.6, 1.45, 0]),
    ball(plum, [0.22, 0.22, 0.22], [0.5, 1.45, 0.1]),
  ])

export const barrelStack = () =>
  buildProp([
    tube(wood, 0.5, 0.5, 1, [-0.45, 0.5, 0], undefined, 8),
    tube('#a0743c', 0.45, 0.45, 0.9, [0.55, 0.45, 0.2], undefined, 8),
    hoop(mustard, 0.5, 0.05, Math.PI * 2, [-0.45, 0.75, 0], [Math.PI / 2, 0, 0]),
    ball(plum, [0.35, 0.35, 0.35], [-0.45, 1.3, 0]),
  ])

export const lostToys = () =>
  buildProp([
    ball(mustard, [0.22, 0.22, 0.22], [0, 0.2, 0]),
    box(plum, [0.35, 0.35, 0.35], [0.45, 0.17, 0.25], [0, 0.6, 0]),
    cone(cream, 0.18, 0.45, [-0.35, 0.2, -0.15], [0, 0, 1.4]),
    rock('#5c4860', [0.15, 0.08, 0.15], [0.1, 0.05, -0.4]),
  ])
