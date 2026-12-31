import { ball, box, buildProp, cone, gem, glow, hoop, rock, tube } from '../parts'

const marble = '#dcd6d0'
const marbleShade = '#aaa2a4'
const gold = '#d8a030'
const flame = '#ff8a10'
const yellow = '#ffd040'

export const marbleColumn = () =>
  buildProp([
    box(marbleShade, [2, 0.45, 2], [0, 0.22, 0]),
    tube(marble, 0.7, 0.8, 4.4, [0, 2.6, 0], undefined, 10),
    box(marble, [1.8, 0.4, 1.8], [0, 5, 0]),
    box(gold, [1.55, 0.2, 1.55], [0, 4.72, 0]),
  ])

export const fallenColumn = () =>
  buildProp([
    tube(marble, 0.6, 0.62, 2.4, [-0.3, 0.55, 0], [0, 0.3, Math.PI / 2], 10),
    tube(marbleShade, 0.6, 0.6, 0.9, [1.6, 0.5, 0.5], [0.2, 0.8, Math.PI / 2], 10),
    box(gold, [0.5, 0.3, 1.4], [-1.7, 0.2, 0.3], [0, 0.4, 0]),
    rock(marbleShade, [0.4, 0.3, 0.4], [0.9, 0.2, -0.6]),
  ])

export const burningCurtain = () =>
  buildProp([
    tube(gold, 0.09, 0.09, 2.8, [0, 3.7, 0], [0, 0, Math.PI / 2]),
    ...[-1.2, 1.2].map((x) => tube(marbleShade, 0.16, 0.2, 3.7, [x, 1.85, 0])),
    ...[-0.8, -0.3, 0.25, 0.75].map((x, index) => box(index % 2 ? '#4c2458' : '#5c2c68', [0.52, 2.2 - (index % 3) * 0.4, 0.14], [x, 2.55 + (index % 3) * 0.2, (index % 2) * 0.08])),
    ...[-0.8, -0.3, 0.25, 0.75].map((x, index) => glow(cone(index % 2 ? yellow : flame, 0.26, 0.8, [x, 1.2 + (index % 3) * 0.4, 0], [Math.PI, 0, 0], 4))),
  ])

export const candelabrum = () =>
  buildProp([
    cone(gold, 0.5, 0.5, [0, 0.25, 0]),
    tube(gold, 0.08, 0.1, 2, [0, 1.3, 0]),
    box(gold, [1.2, 0.08, 0.08], [0, 2.1, 0]),
    ...[-0.6, 0, 0.6].flatMap((x) => [tube('#f4ecd8', 0.08, 0.08, 0.45, [x, 2.35, 0]), glow(gem(yellow, [0.11, 0.25, 0.11], [x, 2.8, 0]))]),
  ])

export const emberHeap = () =>
  buildProp([
    rock('#3c343c', [0.7, 0.3, 0.65], [0, 0.15, 0]),
    box('#5c4030', [1.3, 0.18, 0.2], [0, 0.35, 0.1], [0, 0.6, 0.2]),
    glow(gem(flame, [0.16, 0.45, 0.16], [0.15, 0.6, 0])),
    glow(gem(yellow, [0.1, 0.3, 0.1], [-0.25, 0.5, 0.15])),
  ])

export const bustPlinth = () =>
  buildProp([
    box(marbleShade, [1.3, 1.3, 1.3], [0, 0.65, 0]),
    box(marble, [1.5, 0.2, 1.5], [0, 1.4, 0]),
    ball(marble, [0.45, 0.55, 0.45], [0, 2.3, 0]),
    box(marble, [1, 0.5, 0.55], [0, 1.75, 0]),
    hoop(gold, 0.4, 0.08, Math.PI * 2, [0, 2.75, 0], [Math.PI / 2, 0, 0]),
  ])
