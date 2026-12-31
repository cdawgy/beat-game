import { box, buildProp, cone, gem, glow, rock, tube } from '../parts'

const black = '#201c28'
const slate = '#38323f'
const glass = '#6c6480'
const gold = '#ffcc40'
const white = '#fff6d0'

export const glassSpire = () =>
  buildProp([
    cone(black, 0.9, 4.2, [0, 2, 0], [0, 0, 0.1], 4),
    cone(glass, 0.5, 2.8, [0.75, 1.3, 0.2], [0, 0, -0.4], 4),
    cone(slate, 0.45, 1.9, [-0.7, 0.85, -0.25], [-0.3, 0, 0.55], 4),
    glow(gem(white, [0.12, 0.6, 0.12], [0.22, 4, 0])),
  ])

export const rimRock = () =>
  buildProp([
    rock(black, [1.4, 1.2, 1.2], [0, 0.7, 0]),
    rock(slate, [0.9, 0.9, 0.85], [0.4, 1.7, -0.1], [0.3, 0.7, 0.2]),
    cone(glass, 0.35, 1.4, [-0.6, 1.9, 0.2], [0, 0, 0.4], 4),
  ])

export const fusedShards = () =>
  buildProp([
    rock(black, [0.7, 0.3, 0.65], [0, 0.15, 0]),
    glow(gem(gold, [0.18, 0.7, 0.18], [0, 0.75, 0], [0, 0, 0.3])),
    glow(gem(white, [0.12, 0.4, 0.12], [0.4, 0.5, 0.15], [0, 0, -0.6])),
    cone(glass, 0.2, 0.8, [-0.4, 0.45, -0.1], [0, 0, 0.7], 4),
  ])

export const crownMarker = () =>
  buildProp([
    box(slate, [1.6, 0.4, 1.6], [0, 0.2, 0]),
    box(black, [0.8, 2.6, 0.8], [0, 1.6, 0]),
    tube(gold, 0.65, 0.5, 0.35, [0, 3.05, 0]),
    ...[0, 1, 2, 3, 4].map((index) => glow(cone(gold, 0.14, 0.7, [Math.sin((index * Math.PI * 2) / 5) * 0.55, 3.55, Math.cos((index * Math.PI * 2) / 5) * 0.55], undefined, 4))),
  ])

export const glassCrack = () =>
  buildProp([
    glow(box('#c89a30', [1.6, 0.04, 0.1], [0, 0.04, 0], [0, 0.3, 0])),
    glow(box('#c89a30', [0.9, 0.04, 0.08], [0.6, 0.04, 0.45], [0, -0.7, 0])),
    rock(slate, [0.3, 0.18, 0.28], [-0.6, 0.1, 0.35]),
  ])

export const paleFlame = () =>
  buildProp([
    tube(slate, 0.55, 0.35, 0.5, [0, 1.4, 0]),
    tube(black, 0.2, 0.35, 1.2, [0, 0.6, 0]),
    glow(cone(white, 0.4, 1.1, [0, 2.2, 0])),
    glow(cone(gold, 0.25, 0.7, [0.22, 2, 0.15])),
  ])
