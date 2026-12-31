import { ball, box, buildProp, cone, dome, glow, hoop, rock, tube, type Triple } from '../parts'

const china = '#d8ccdc'
const rim = '#8a9ae0'
const wax = '#f0e0c0'
const gold = '#ffd76a'
const peach = '#ff9f6b'
const honey = '#c88a20'
const sponge = '#d8a464'
const icing = '#f4e4f0'
const pewter = '#8a80a8'

export const giantPlate = () =>
  buildProp([
    tube(china, 1.5, 1.2, 0.2, [0, 0.1, 0], undefined, 12),
    tube(rim, 1.75, 1.55, 0.14, [0, 0.24, 0], undefined, 12),
    tube(china, 1.3, 1.3, 0.1, [0, 0.33, 0], undefined, 12),
    hoop(gold, 1.45, 0.05, Math.PI * 2, [0, 0.36, 0], [Math.PI / 2, 0, 0]),
    dome(sponge, 0.6, 0.8, [-0.3, 0.38, 0.1]),
    ball('#8ad090', [0.3, 0.3, 0.3], [0.55, 0.62, -0.3]),
    ball(peach, [0.26, 0.26, 0.26], [0.6, 0.58, 0.45]),
  ])

const flame = ([x, y, z]: Triple, size = 1) => [glow(cone(peach, 0.24 * size, 0.62 * size, [x, y + 0.3 * size, z])), glow(cone('#fff2b0', 0.12 * size, 0.4 * size, [x, y + 0.24 * size, z + 0.1 * size], undefined, 5))]

export const tallCandle = () =>
  buildProp([
    tube(pewter, 0.55, 0.9, 0.3, [0, 0.15, 0], undefined, 10),
    tube(gold, 0.22, 0.34, 0.5, [0, 0.55, 0], undefined, 8),
    tube(pewter, 0.62, 0.3, 0.28, [0, 0.95, 0], undefined, 10),
    tube(wax, 0.36, 0.4, 3.4, [0, 2.75, 0], undefined, 8),
    ...[[0.34, 4.0, 0.1], [-0.3, 3.5, 0.2], [0.05, 4.2, -0.34]].map(([x, y, z]) => ball('#fff0d0', [0.12, 0.3, 0.12], [x, y, z])),
    tube('#3a2a30', 0.03, 0.03, 0.24, [0, 4.55, 0]),
    ...flame([0, 4.6, 0]),
  ])

export const honeyPool = () =>
  buildProp([
    tube(honey, 0.8, 0.95, 0.06, [0, 0.03, 0], undefined, 9),
    tube(honey, 0.45, 0.55, 0.07, [0.8, 0.035, 0.4], undefined, 7),
    tube('#e0a830', 0.35, 0.4, 0.09, [-0.1, 0.05, -0.1], undefined, 7),
    glow(box(gold, [0.14, 0.03, 0.08], [0.25, 0.1, 0.2], [0, 0.6, 0])),
  ])

export const teaCup = () =>
  buildProp([
    tube(china, 1.15, 0.9, 0.14, [0, 0.07, 0], undefined, 10),
    tube(china, 0.85, 0.55, 1.1, [0, 0.7, 0], undefined, 10),
    tube(rim, 0.89, 0.89, 0.14, [0, 1.25, 0], undefined, 10),
    tube('#8a6a34', 0.74, 0.74, 0.06, [0, 1.34, 0], undefined, 10),
    hoop(china, 0.42, 0.11, Math.PI, [0.82, 0.75, 0], [0, 0, -Math.PI / 2]),
    ball('#b8a8c8', [0.18, 0.28, 0.18], [0.1, 1.85, 0]),
  ])

export const layerCake = () =>
  buildProp([
    tube(pewter, 1.5, 0.5, 0.25, [0, 0.12, 0], undefined, 10),
    ...[[1.4, 0.65, 0.9], [1, 1.55, 0.7], [0.62, 2.3, 0.6]].flatMap(([radius, height, tall]) => [
      tube(sponge, radius, radius, tall, [0, height, 0], undefined, 10),
      tube(icing, radius * 1.06, radius * 1.06, 0.16, [0, height + tall / 2, 0], undefined, 10),
      ...[0, 1, 2, 3, 4].map((index) => cone(icing, 0.15, 0.36, [Math.cos(index * 1.256) * radius, height + tall / 2 - 0.2, Math.sin(index * 1.256) * radius], [Math.PI, 0, 0], 4)),
    ]),
    tube(wax, 0.08, 0.08, 0.5, [0, 2.95, 0]),
    ...flame([0, 3.15, 0], 0.6),
  ])

export const standingFork = () =>
  buildProp([
    box(pewter, [0.3, 3.2, 0.14], [0, 1.6, 0]),
    box(pewter, [1.1, 0.35, 0.14], [0, 3.3, 0]),
    ...[-0.46, -0.15, 0.15, 0.46].map((x) => cone(china, 0.11, 1.2, [x, 4.05, 0], undefined, 4)),
    rock(sponge, [0.75, 0.3, 0.6], [0, 0.15, 0]),
  ])

export const sugarCubes = () =>
  buildProp([
    box(icing, [0.6, 0.55, 0.6], [0, 0.28, 0], [0, 0.3, 0]),
    box(china, [0.5, 0.45, 0.5], [0.55, 0.23, 0.25], [0, -0.4, 0]),
    box(icing, [0.45, 0.42, 0.45], [0.1, 0.75, 0.05], [0.1, 0.9, 0]),
  ])

export const saltShaker = () =>
  buildProp([
    tube(pewter, 0.72, 0.8, 0.2, [0, 0.1, 0], undefined, 8),
    tube(china, 0.55, 0.68, 1.2, [0, 0.8, 0], undefined, 8),
    tube(rim, 0.61, 0.61, 0.18, [0, 0.8, 0], undefined, 8),
    tube(pewter, 0.58, 0.58, 0.2, [0, 1.5, 0], undefined, 8),
    dome(pewter, 0.55, 0.8, [0, 1.6, 0]),
    ...[[0, 0], [0.22, 0.12], [-0.2, 0.16]].map(([x, z]) => glow(ball(gold, [0.07, 0.07, 0.07], [x, 2.02, z]))),
  ])

export const crumbs = () =>
  buildProp([[0, 0, 0.14], [0.35, 0.2, 0.09], [-0.25, 0.3, 0.11], [0.1, -0.35, 0.08]].map(([x, z, size], index) => rock(index % 2 ? sponge : '#a87848', [size, size * 0.7, size], [x, size * 0.4, z])))

export const creamCake = () =>
  buildProp([
    tube(pewter, 1.05, 0.4, 0.3, [0, 0.15, 0], undefined, 10),
    tube(sponge, 0.9, 0.9, 0.55, [0, 0.58, 0], undefined, 10),
    tube('#fff4ea', 0.96, 0.96, 0.26, [0, 0.96, 0], undefined, 10),
    tube(sponge, 0.86, 0.9, 0.4, [0, 1.28, 0], undefined, 10),
    dome('#fff4ea', 0.9, 0.45, [0, 1.48, 0]),
    ...[0, 1, 2, 3, 4, 5].map((index) => cone('#fff4ea', 0.2, 0.34, [Math.cos(index * 1.047) * 0.6, 1.85, Math.sin(index * 1.047) * 0.6])),
    ...[0, 2, 4].map((index) => glow(ball(gold, [0.13, 0.13, 0.13], [Math.cos(index * 1.047) * 0.6, 2.12, Math.sin(index * 1.047) * 0.6]))),
    cone('#fff4ea', 0.24, 0.55, [0, 2.15, 0]),
    glow(ball(peach, [0.2, 0.2, 0.2], [0, 2.5, 0])),
  ])
