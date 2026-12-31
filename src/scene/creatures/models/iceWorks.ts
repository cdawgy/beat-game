import { arc, bothSides, part, tube } from '../parts'
import type { Creature } from '../creature'
import { block, eyes, limb, mirror, orb, ringOf, rock, spike } from '../shapes'
import type { EnemyRole } from '../../../world/state'

const iron = '#86a0b8'
const ironDark = '#2c3c58'
const blue = '#5478b4'
const rime = '#b0c4d4'
const brass = '#c89050'
const skin = '#c09884'
const teal = '#6affea'
const amber = '#ffb45a'

const iceCog = () => [
  part(tube(0.34, 0.34, 0.22, 8), rime, { at: [0, 0.48, 0], turn: [Math.PI / 2, 0, 0] }),
  ...ringOf(7, (angle) => block([0.17, 0.2, 0.2], brass, [Math.sin(angle) * 0.42, 0.48 + Math.cos(angle) * 0.42, 0], [0, 0, -angle])),
  orb(0.17, ironDark, [0, 0.48, 0.1]),
  ...eyes(amber, 0.08, 0.5, 0.26, 0.09, 2.4),
  ...bothSides((side) => [
    limb(mirror(side, [0.15, 0.24, 0]), mirror(side, [0.26, 0.03, 0.08]), 0.05, 0.04, ironDark),
    block([0.14, 0.06, 0.2], brass, mirror(side, [0.26, 0.03, 0.12])),
  ]),
]

const rimeDwarf = () => [
  ...bothSides((side) => [
    block([0.34, 0.4, 0.4], ironDark, mirror(side, [0.24, 0.2, 0])),
    rock(0.26, iron, mirror(side, [0.56, 1.18, 0])),
    limb(mirror(side, [0.6, 1.1, 0]), mirror(side, [0.68, 0.7, 0.3]), 0.14, 0.12, blue),
    orb(0.13, skin, mirror(side, [0.68, 0.68, 0.34])),
    spike(mirror(side, [0.22, 1.72, 0]), mirror(side, [0.6, 2.02, -0.1]), 0.11, brass),
  ]),
  part(tube(0.45, 0.58, 0.8, 6), blue, { at: [0, 0.8, 0] }),
  part(tube(0.6, 0.6, 0.14, 6), brass, { at: [0, 0.6, 0] }),
  orb(0.3, skin, [0, 1.42, 0.05]),
  part(tube(0.24, 0.35, 0.3, 7), iron, { at: [0, 1.66, 0] }),
  spike([0, 1.34, 0.28], [0, 0.55, 0.62], 0.3, rime),
  ...eyes(teal, 0.11, 1.46, 0.32, 0.09, 2.4),
  limb([0.72, 0.25, 0.34], [0.66, 1.3, 0.34], 0.06, 0.06, brass),
  block([0.34, 0.34, 0.62], iron, [0.66, 1.45, 0.34]),
  block([0.36, 0.1, 0.12], teal, [0.66, 1.45, 0.67], [0, 0, 0], 1.8),
]

const iceDrill = () => [
  ...bothSides((side) => [
    block([0.3, 0.42, 1.9], ironDark, mirror(side, [0.62, 0.25, -0.35])),
    ...[-1, -0.35, 0.3].map((z) => part(tube(0.18, 0.18, 0.1, 6), brass, { at: mirror(side, [0.82, 0.25, z]), turn: [0, 0, Math.PI / 2] })),
    block([0.16, 0.14, 0.08], amber, mirror(side, [0.3, 0.98, 0.45]), [0, 0, 0], 2.4),
  ]),
  block([0.95, 0.55, 1.6], blue, [0, 0.68, -0.4]),
  block([0.75, 0.4, 0.6], iron, [0, 1.12, -0.7]),
  part(tube(0.12, 0.12, 0.55, 5), ironDark, { at: [0.2, 1.5, -0.95] }),
  orb(0.14, rime, [0.22, 1.85, -1]),
  part(tube(0.48, 0.52, 0.3, 8), brass, { at: [0, 0.66, 0.55], turn: [Math.PI / 2, 0, 0] }),
  spike([0, 0.66, 0.66], [0, 0.66, 2.1], 0.5, iron),
  ...[0.95, 1.3, 1.65].map((z, index) => part(arc(0.38 - index * 0.1, 0.05, Math.PI * 2, 8), teal, { at: [0, 0.66, z], glow: 1.5 })),
]

const valveGunner = () => [
  ...bothSides((side) => [limb(mirror(side, [0.14, 1, 0]), mirror(side, [0.34, 0.06, 0.1]), 0.09, 0.07, ironDark), block([0.22, 0.12, 0.36], iron, mirror(side, [0.34, 0.06, 0.16]))]),
  part(tube(0.22, 0.28, 0.75, 6), blue, { at: [0, 1.4, 0] }),
  orb(0.23, skin, [0, 2.02, 0]),
  part(tube(0.12, 0.28, 0.24, 6), brass, { at: [0, 2.24, 0] }),
  ...eyes(teal, 0.09, 2.04, 0.21, 0.09, 2.4),
  part(tube(0.19, 0.19, 1.9, 7), iron, { at: [0.45, 1.75, 0.4], turn: [Math.PI / 2 - 0.18, 0, 0] }),
  part(tube(0.28, 0.28, 0.2, 7), brass, { at: [0.45, 1.92, 1.32], turn: [Math.PI / 2 - 0.18, 0, 0] }),
  orb(0.13, teal, [0.45, 1.95, 1.45], [1, 1, 1], 2.4),
  limb([0.22, 1.65, 0], [0.45, 1.66, 0.3], 0.08, 0.07, blue),
  limb([-0.22, 1.65, 0], [0.3, 1.55, 0.55], 0.08, 0.06, blue),
  part(tube(0.24, 0.24, 0.85, 7), ironDark, { at: [-0.15, 1.6, -0.4] }),
  part(arc(0.55, 0.08, Math.PI * 2, 9), amber, { at: [-0.15, 2.3, -0.45], glow: 1.4 }),
  block([1.1, 0.07, 0.07], amber, [-0.15, 2.3, -0.45], [0, 0, 0], 1.4),
  block([0.07, 1.1, 0.07], amber, [-0.15, 2.3, -0.45], [0, 0, 0], 1.4),
]

const frozenPiston = () => [
  ...bothSides((side) => [
    block([1.1, 0.5, 2.1], ironDark, mirror(side, [1.15, 0.25, 0])),
    part(tube(0.45, 0.45, 2.2, 8), blue, { at: mirror(side, [1.25, 1.55, -0.2]) }),
    part(tube(0.24, 0.24, 1.4, 6), rime, { at: mirror(side, [1.25, 3.2, -0.2]) }),
    part(tube(0.55, 0.55, 0.28, 8), brass, { at: mirror(side, [1.25, 2.6, -0.2]) }),
    limb(mirror(side, [1.3, 2.2, 0.2]), mirror(side, [1.9, 1.1, 1]), 0.3, 0.24, iron),
    block([0.65, 0.75, 0.75], ironDark, mirror(side, [2, 0.9, 1.1])),
    block([0.42, 0.26, 0.12], amber, mirror(side, [0.42, 2.75, 0.9]), [0, 0, side * 0.3], 2.4),
    ...[0, 1, 2].map((index) => spike(mirror(side, [0.3 + index * 0.55, 3.55, 0.55]), mirror(side, [0.3 + index * 0.55, 2.9 + index * 0.12, 0.62]), 0.14, rime)),
  ]),
  block([2.3, 1.7, 1.5], iron, [0, 2.2, 0]),
  block([1.5, 0.3, 0.14], ironDark, [0, 2.35, 0.78]),
  block([1.2, 0.55, 0.12], teal, [0, 1.75, 0.79], [0, 0, 0], 1.3),
  ...[-0.4, 0, 0.4].map((x) => block([0.12, 0.62, 0.12], ironDark, [x, 1.75, 0.84])),
  block([3.6, 0.8, 1.3], blue, [0, 4.1, -0.2]),
  block([3.8, 0.2, 1.45], brass, [0, 3.72, -0.2]),
  block([2.4, 0.3, 1.1], rime, [0, 4.62, -0.2]),
]

const steamWisp = () => [
  rock(0.38, rime, [0, 0.85, 0.15], [1, 0.85, 1]),
  rock(0.28, iron, [0.1, 0.87, -0.35]),
  rock(0.2, rime, [-0.12, 0.9, -0.72]),
  rock(0.13, iron, [0.06, 0.92, -1.02]),
  rock(0.08, rime, [-0.02, 0.94, -1.24]),
  part(tube(0.2, 0.24, 0.16, 8), brass, { at: [0, 0.85, 0.5], turn: [Math.PI / 2, 0, 0] }),
  ...eyes(amber, 0.09, 0.9, 0.6, 0.1, 2.6),
  spike([0, 1.08, 0.2], [0, 1.5, -0.2], 0.1, teal, 1.4),
  ...bothSides((side) => [
    limb(mirror(side, [0.25, 0.85, 0.2]), mirror(side, [0.85, 0.95, 0.05]), 0.17, 0.12, rime),
    limb(mirror(side, [0.85, 0.95, 0.05]), mirror(side, [1.25, 0.95, -0.4]), 0.12, 0.08, iron),
    limb(mirror(side, [1.25, 0.95, -0.4]), mirror(side, [1.0, 0.95, -0.7]), 0.08, 0.03, rime),
    orb(0.07, teal, mirror(side, [0.85, 1.08, 0.05]), [1, 1, 1], 2),
  ]),
]

export const iceWorks = {
  swarmling: { build: iceCog, gait: { style: 'hop', height: 0.35 }, scale: 1.2, burst: { colour: teal, glow: 1.6 } },
  footman: { build: rimeDwarf, gait: { style: 'hop', height: 0.25 } },
  charger: { build: iceDrill, gait: { style: 'gallop', height: 0.15 } },
  shooter: { build: valveGunner, gait: { style: 'lumber', height: 0.12 } },
  crusher: { build: frozenPiston, gait: { style: 'stomp', height: 0.35 } },
  drifter: { build: steamWisp, gait: { style: 'flutter', height: 0.4, elevation: 1.5 }, wings: { root: 0.3, floor: 0.4, strength: 0.5 } },
} satisfies Partial<Record<EnemyRole, Creature>>
