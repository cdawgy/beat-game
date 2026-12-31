import { bothSides, part, tube } from '../parts'
import type { Creature } from '../creature'
import { block, eyes, limb, mirror, orb, rock, sheet, spike } from '../shapes'
import type { EnemyRole } from '../../../world/state'

const snow = '#a8b4d4'
const shade = '#6a76a6'
const night = '#34386a'
const coat = '#5a4a78'
const wood = '#6e4a58'
const ice = '#8cc8e4'
const pink = '#ff7ae0'
const cyan = '#5ae8ff'

const snowLouse = () => [
  rock(0.34, snow, [0, 0.36, -0.22], [1.1, 0.7, 1]),
  rock(0.3, shade, [0, 0.4, 0.1], [1.15, 0.75, 0.8]),
  rock(0.24, snow, [0, 0.38, 0.4], [1, 0.75, 1]),
  ...eyes(pink, 0.14, 0.46, 0.6, 0.11, 2.4),
  ...bothSides((side) => [
    ...[-0.28, 0.05, 0.36].map((z) => limb(mirror(side, [0.22, 0.32, z]), mirror(side, [0.6, 0.02, z * 1.35]), 0.055, 0.03, night)),
    spike(mirror(side, [0.1, 0.48, 0.55]), mirror(side, [0.36, 0.75, 0.9]), 0.05, cyan, 1.5),
  ]),
  spike([0, 0.45, -0.5], [0, 0.55, -0.82], 0.09, ice),
  spike([0, 0.55, 0.05], [0, 0.82, -0.12], 0.07, ice),
]

const frozenTraveller = () => [
  ...bothSides((side) => [block([0.24, 0.6, 0.28], night, mirror(side, [0.17, 0.3, 0])), block([0.28, 0.14, 0.4], wood, mirror(side, [0.17, 0.07, 0.06]))]),
  part(tube(0.3, 0.55, 1, 6), coat, { at: [0, 1.05, 0] }),
  part(tube(0.56, 0.57, 0.14, 6), snow, { at: [0, 0.62, 0] }),
  orb(0.3, shade, [0, 1.8, 0]),
  part(tube(0.04, 0.42, 0.55, 6), coat, { at: [0, 2.05, -0.06], turn: [-0.2, 0, 0] }),
  block([0.34, 0.26, 0.1], night, [0, 1.78, 0.26]),
  ...eyes(cyan, 0.08, 1.8, 0.34, 0.08, 2.6),
  spike([0, 1.62, 0.3], [0, 1.25, 0.46], 0.1, ice),
  block([0.66, 0.62, 0.36], wood, [0, 1.35, -0.45]),
  part(tube(0.17, 0.17, 0.82, 6), shade, { at: [0, 1.75, -0.48], turn: [0, 0, Math.PI / 2] }),
  limb([0.34, 1.5, 0], [0.62, 1.1, 0.25], 0.13, 0.1, coat),
  limb([-0.34, 1.5, 0], [-0.55, 1.0, 0.1], 0.13, 0.1, coat),
  limb([0.68, 0.05, 0.45], [0.6, 2.35, 0.2], 0.055, 0.045, wood),
  orb(0.13, pink, [0.6, 2.48, 0.19], [1, 1.3, 1], 2.2),
]

const sledge = () => [
  ...bothSides((side) => [
    block([0.12, 0.12, 2.7], night, mirror(side, [0.58, 0.1, -0.05])),
    limb(mirror(side, [0.58, 0.1, 1.28]), mirror(side, [0.5, 0.72, 1.72]), 0.08, 0.07, night),
    limb(mirror(side, [0.5, 0.72, 1.72]), mirror(side, [0.3, 0.95, 1.5]), 0.07, 0.05, night),
    ...[-0.85, 0.15, 0.95].map((z) => block([0.1, 0.36, 0.1], wood, mirror(side, [0.55, 0.32, z]))),
    block([0.14, 0.18, 2.1], wood, mirror(side, [0.55, 0.62, -0.1])),
    spike(mirror(side, [0.55, 0.55, 1.1]), mirror(side, [0.78, 0.45, 2]), 0.09, ice),
  ]),
  block([1.1, 0.14, 2.15], wood, [0, 0.5, -0.1]),
  block([0.85, 0.42, 0.7], coat, [0, 0.8, -0.65]),
  rock(0.4, shade, [0.05, 0.88, 0.02], [1.15, 0.85, 1]),
  rock(0.3, snow, [0, 1.12, -0.6], [1.6, 0.4, 1.1]),
  block([0.72, 0.4, 0.42], night, [0, 0.82, 0.72]),
  ...eyes(pink, 0.2, 0.9, 0.97, 0.17, 2.6),
  ...[-0.24, 0, 0.24].map((x) => spike([x, 0.66, 0.92], [x, 0.5, 1.05], 0.07, ice, 1.3)),
  limb([0, 0.6, -1.15], [0, 1.45, -1.35], 0.06, 0.05, wood),
  orb(0.14, cyan, [0, 1.55, -1.36], [1, 1.2, 1], 2.2),
]

const icicleSlinger = () => [
  ...bothSides((side) => [limb(mirror(side, [0.1, 1.05, 0]), mirror(side, [0.3, 0.05, 0.05]), 0.07, 0.04, night), block([0.14, 0.08, 0.3], night, mirror(side, [0.3, 0.04, 0.12]))]),
  part(tube(0.17, 0.26, 0.85, 5), shade, { at: [0, 1.45, 0] }),
  block([0.5, 0.12, 0.3], pink, [0, 1.14, 0], [0, 0, 0], 1.3),
  orb(0.24, snow, [0, 2.1, 0]),
  ...eyes(cyan, 0.09, 2.12, 0.21, 0.09, 2.6),
  spike([0, 2.28, -0.05], [0, 2.95, -0.3], 0.14, coat),
  ...bothSides((side) => [
    limb(mirror(side, [0.18, 1.78, 0]), mirror(side, [0.72, 1.95, 0.1]), 0.08, 0.06, shade),
    limb(mirror(side, [0.72, 1.95, 0.1]), mirror(side, [0.95, 2.45, 0.15]), 0.06, 0.05, shade),
    ...[-0.22, 0.05, 0.3].map((spread, index) => spike(mirror(side, [0.95, 2.45, 0.15]), mirror(side, [1.05 + spread, 3.25 - index * 0.12, 0.15]), 0.09, ice, 1.5)),
  ]),
  sheet([[0, 1.85, -0.18], [-0.75, 1.0, -0.6], [-0.2, 1.15, -0.55], [0, 0.75, -0.6], [0.35, 1.2, -0.55], [0.75, 0.95, -0.6]], coat),
]

const milestoneGiant = () => [
  ...bothSides((side) => [
    block([0.85, 1.25, 0.95], night, mirror(side, [0.68, 0.62, 0])),
    block([1.05, 0.35, 1.3], shade, mirror(side, [0.72, 0.17, 0.15])),
    rock(0.62, shade, mirror(side, [1.55, 3.15, 0])),
    limb(mirror(side, [1.6, 3, 0]), mirror(side, [2.3, 1.9, 0.35]), 0.42, 0.34, night),
    rock(0.72, shade, mirror(side, [2.42, 1.4, 0.55]), [1, 1.15, 1]),
    ...[-0.3, 0.05, 0.4].map((x) => spike(mirror(side, [2.3 + x * 0.5, 0.9, 0.55 + x]), mirror(side, [2.4 + x * 0.6, 0.35, 0.65 + x]), 0.14, ice)),
  ]),
  block([2.35, 2.5, 1.55], shade, [0, 2.5, 0]),
  part(tube(1.175, 1.175, 1.55, 10), shade, { at: [0, 3.75, 0], turn: [Math.PI / 2, 0, 0] }),
  rock(0.8, snow, [0, 4.85, -0.05], [1.35, 0.35, 1]),
  block([2.42, 0.24, 1.62], pink, [0, 2.45, 0], [0, 0, 0], 1.3),
  ...[-0.55, 0, 0.55].map((x) => block([0.22, 0.6, 0.1], cyan, [x, 1.82, 0.8], [0, 0, 0], 1.6)),
  block([1.3, 0.55, 0.14], night, [0, 3.65, 0.78]),
  ...eyes('#fff0ff', 0.32, 3.66, 0.86, 0.26, 2.6),
  block([1.5, 0.22, 0.3], night, [0, 4.05, 0.8]),
]

const iceTern = () => [
  orb(0.24, snow, [0, 0.8, 0], [0.9, 0.85, 1.9]),
  orb(0.19, snow, [0, 0.93, 0.5]),
  orb(0.17, night, [0, 1.02, 0.48], [1, 0.6, 1]),
  spike([0, 0.91, 0.62], [0, 0.86, 1.15], 0.08, pink, 1.4),
  ...eyes(cyan, 0.12, 0.95, 0.65, 0.08, 2.4),
  ...bothSides((side) => [
    sheet([mirror(side, [0.15, 0.86, 0.3]), mirror(side, [0.85, 0.94, 0.2]), mirror(side, [1.75, 0.9, -0.55]), mirror(side, [0.8, 0.86, -0.12]), mirror(side, [0.15, 0.82, -0.18])], snow),
    limb(mirror(side, [0.15, 0.88, 0.3]), mirror(side, [0.85, 0.96, 0.2]), 0.07, 0.05, night),
    limb(mirror(side, [0.85, 0.96, 0.2]), mirror(side, [1.75, 0.92, -0.55]), 0.05, 0.02, night),
    spike(mirror(side, [0.08, 0.8, -0.3]), mirror(side, [0.45, 0.78, -1.25]), 0.08, ice),
  ]),
]

export const frozenCauseway = {
  swarmling: { build: snowLouse, scale: 1.25, gait: { style: 'scuttle', height: 0.2 }, burst: { colour: cyan, glow: 1.6 } },
  footman: { build: frozenTraveller, gait: { style: 'lumber', height: 0.15 } },
  charger: { build: sledge, gait: { style: 'gallop', height: 0.2 } },
  shooter: { build: icicleSlinger, gait: { style: 'hover', height: 0.15, elevation: 0.2 } },
  crusher: { build: milestoneGiant, gait: { style: 'stomp', height: 0.3 } },
  drifter: { build: iceTern, gait: { style: 'flutter', height: 0.3, elevation: 1.5 }, wings: { root: 0.2, floor: 0.4, strength: 0.9 } },
} satisfies Partial<Record<EnemyRole, Creature>>
