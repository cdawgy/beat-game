import { bothSides, cone, part, tube } from '../parts'
import type { Creature } from '../creature'
import { block, eyes, limb, mirror, orb, ringOf, rock, spike } from '../shapes'
import type { EnemyRole } from '../../../world/state'

const soot = '#6c6472'
const sootDark = '#4a4450'
const pale = '#ded8d0'
const coat = '#8a7a92'
const hide = '#6e6a88'
const hideDark = '#4e4a66'
const wax = '#f0e4c0'
const brick = '#b0654a'
const mortar = '#8a7a74'
const ember = '#ff8a20'
const lamplight = '#ffd860'

const sootSprite = () => [
  orb(0.42, soot, [0, 0.55, 0]),
  ...ringOf(9, (angle, index) => spike([Math.sin(angle) * 0.3, 0.6, Math.cos(angle) * 0.3 - 0.05], [Math.sin(angle) * 0.68, 0.7 + (index % 2) * 0.3, Math.cos(angle) * 0.6 - 0.15], 0.13, index % 2 ? soot : sootDark)),
  spike([0, 0.8, -0.1], [0.1, 1.35, -0.25], 0.16, sootDark),
  ...eyes(lamplight, 0.16, 0.66, 0.42, 0.17, 3),
  ...bothSides((side) => [limb(mirror(side, [0.18, 0.3, 0]), mirror(side, [0.3, 0.02, 0.12]), 0.07, 0.05, sootDark)]),
]

const facelessNeighbour = () => [
  part(tube(0.28, 0.55, 1.5, 6), coat, { at: [0, 1.25, 0] }),
  block([0.14, 1.2, 0.1], '#54465e', [0, 1.3, 0.42], [-0.17, 0, 0]),
  orb(0.34, pale, [0, 2.32, 0], [0.85, 1.25, 0.85]),
  part(tube(0.55, 0.55, 0.08, 8), '#564a62', { at: [0, 2.66, 0] }),
  part(tube(0.27, 0.33, 0.45, 8), '#564a62', { at: [0, 2.9, 0] }),
  ...eyes('#ffffff', 0.12, 2.34, 0.3, 0.11, 2.9),
  ...bothSides((side) => [
    limb(mirror(side, [0.3, 1.9, 0]), mirror(side, [0.55, 0.85, 0.15]), 0.13, 0.08, coat),
    orb(0.1, pale, mirror(side, [0.57, 0.72, 0.16]), [1, 1.6, 0.6]),
    limb(mirror(side, [0.18, 0.55, 0]), mirror(side, [0.2, 0.02, 0.05]), 0.11, 0.09, '#54465e'),
  ]),
]

const blackDog = () => [
  orb(0.55, hide, [0, 1.05, 0.25], [1, 0.95, 1.2]),
  orb(0.42, hideDark, [0, 0.95, -0.6], [1, 0.9, 1.3]),
  orb(0.36, hide, [0, 1.42, 1.05]),
  block([0.3, 0.24, 0.55], hideDark, [0, 1.3, 1.45]),
  block([0.24, 0.1, 0.45], '#d8d0c8', [0, 1.12, 1.42], [0.2, 0, 0]),
  ...eyes('#ffa820', 0.17, 1.52, 1.38, 0.13, 3.2),
  ...[-0.2, 0.2, 0.6].map((z) => spike([0, 1.45, z], [0, 1.95, z - 0.35], 0.14, hideDark)),
  ...bothSides((side) => [
    spike(mirror(side, [0.2, 1.65, 0.95]), mirror(side, [0.34, 2.15, 0.75]), 0.12, hide),
    limb(mirror(side, [0.35, 0.95, 0.5]), mirror(side, [0.45, 0.05, 0.85]), 0.17, 0.09, hide),
    limb(mirror(side, [0.3, 0.9, -0.75]), mirror(side, [0.42, 0.05, -1.05]), 0.17, 0.08, hideDark),
  ]),
  limb([0, 1.1, -1.05], [0, 1.7, -1.7], 0.14, 0.02, hideDark),
]

const candleThief = () => [
  orb(0.5, '#7a8a6a', [0, 0.9, -0.15], [1, 1.1, 1]),
  part(cone(0.42, 0.75, 6), '#5a6a50', { at: [0, 1.6, -0.3], turn: [-0.5, 0, 0] }),
  orb(0.3, '#c8b098', [0, 1.3, 0.28]),
  spike([0, 1.28, 0.5], [0, 1.15, 0.92], 0.11, '#c8b098'),
  ...eyes('#b8ff30', 0.13, 1.4, 0.54, 0.14, 3),
  orb(0.34, '#8a7458', [0, 1.05, -0.62], [1, 1.1, 0.9]),
  limb([0.4, 1.05, 0.05], [0.68, 1.5, 0.35], 0.11, 0.08, '#7a8a6a'),
  part(tube(0.11, 0.13, 1.1, 6), wax, { at: [0.72, 1.95, 0.4] }),
  orb(0.16, lamplight, [0.72, 2.68, 0.4], [0.9, 1.7, 0.9], 2),
  limb([-0.4, 1.05, 0.05], [-0.6, 0.7, 0.4], 0.11, 0.08, '#7a8a6a'),
  ...bothSides((side) => [limb(mirror(side, [0.22, 0.55, -0.1]), mirror(side, [0.36, 0.04, 0.15]), 0.12, 0.08, '#5a6a50')]),
]

const chimneyGiant = () => [
  block([1.7, 2.1, 1.3], brick, [0, 2.15, 0]),
  block([1.95, 0.28, 1.5], mortar, [0, 3.3, 0]),
  block([0.6, 1, 0.6], brick, [-0.4, 3.9, -0.15]),
  block([0.5, 0.65, 0.5], brick, [0.45, 3.72, -0.15]),
  block([0.78, 0.2, 0.78], mortar, [-0.4, 4.45, -0.15]),
  block([0.66, 0.2, 0.66], mortar, [0.45, 4.1, -0.15]),
  rock(0.34, '#8a8690', [-0.4, 5, -0.3]),
  rock(0.24, '#a8a4ae', [-0.15, 5.45, -0.55]),
  block([0.95, 0.75, 0.1], '#2a1c1c', [0, 1.75, 0.66]),
  block([0.7, 0.35, 0.1], ember, [0, 1.62, 0.7], [0, 0, 0], 2.1),
  ...[-0.22, 0.22].map((x) => block([0.09, 0.75, 0.08], mortar, [x, 1.75, 0.76])),
  ...eyes(ember, 0.42, 2.75, 0.67, 0.26, 3),
  ...bothSides((side) => [
    limb(mirror(side, [0.85, 2.8, 0]), mirror(side, [1.6, 1.7, 0.3]), 0.28, 0.34, mortar),
    rock(0.5, brick, mirror(side, [1.7, 1.35, 0.45])),
    limb(mirror(side, [0.5, 1.1, 0]), mirror(side, [0.65, 0.05, 0.1]), 0.35, 0.42, mortar),
  ]),
]

export const lightlessVillage = {
  swarmling: { build: sootSprite, gait: { style: 'hop', height: 0.4 } },
  footman: { build: facelessNeighbour, gait: { style: 'lumber', height: 0.15 } },
  charger: { build: blackDog, gait: { style: 'gallop', height: 0.6 } },
  shooter: { build: candleThief, gait: { style: 'scuttle', height: 0.15 } },
  crusher: { build: chimneyGiant, gait: { style: 'stomp', height: 0.4 } },
} satisfies Partial<Record<EnemyRole, Creature>>
