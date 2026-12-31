import { arc, bothSides, cone, part, tube } from '../parts'
import type { Creature } from '../creature'
import { band, block, eyes, limb, mirror, orb, ringOf, rock, spike } from '../shapes'
import type { EnemyRole } from '../../../world/state'

const iron = '#8c8890'
const ironDark = '#48444e'
const rust = '#c86830'
const ash = '#d8c0a8'
const fire = '#ffb030'
const ember = '#ff6a20'
const hide = '#d8a890'
const leather = '#6a4430'
const teal = '#5ac0b0'

const slagTick = () => [
  rock(0.46, ironDark, [0, 0.46, -0.15], [1, 0.8, 1.15]),
  orb(0.24, fire, [0, 0.72, -0.2], [1, 0.6, 1.2], 2.4),
  orb(0.22, iron, [0, 0.36, 0.4]),
  ...eyes(fire, 0.11, 0.44, 0.58, 0.1, 3),
  ...bothSides((side) => [
    spike(mirror(side, [0.12, 0.3, 0.55]), mirror(side, [0.22, 0.2, 0.92]), 0.08, ash),
    ...[0.3, -0.05, -0.4].flatMap((z) => [
      limb(mirror(side, [0.3, 0.45, z]), mirror(side, [0.72, 0.62, z * 1.3]), 0.07, 0.06, rust),
      limb(mirror(side, [0.72, 0.62, z * 1.3]), mirror(side, [0.9, 0.02, z * 1.6]), 0.06, 0.04, rust),
    ]),
  ]),
]

const chainThrall = () => [
  part(tube(0.48, 0.36, 1, 7), hide, { at: [0, 1.45, 0] }),
  part(tube(0.4, 0.46, 0.3, 7), leather, { at: [0, 0.95, 0] }),
  orb(0.3, hide, [0, 2.2, 0.12]),
  block([0.62, 0.22, 0.56], iron, [0, 2.42, 0.1]),
  block([0.1, 0.5, 0.1], iron, [0, 2.2, 0.4]),
  ...eyes(fire, 0.13, 2.22, 0.39, 0.1, 3),
  band(0.3, 0.08, iron, [0, 1.95, 0.05]),
  ...bothSides((side) => [
    block([0.28, 0.85, 0.34], leather, mirror(side, [0.24, 0.42, 0])),
    block([0.34, 0.18, 0.48], ironDark, mirror(side, [0.24, 0.09, 0.08])),
    limb(mirror(side, [0.45, 1.8, 0]), mirror(side, [0.85, 1.25, 0.2]), 0.16, 0.14, hide),
    limb(mirror(side, [0.85, 1.25, 0.2]), mirror(side, [0.8, 0.95, 0.65]), 0.14, 0.12, hide),
    part(arc(0.16, 0.07, Math.PI * 2, 7), iron, { at: mirror(side, [0.8, 0.95, 0.65]), turn: [0.9, 0, 0] }),
  ]),
  ...[0, 1, 2, 3].map((link) => part(arc(0.14, 0.045, Math.PI * 2, 6), ash, { at: [-0.6 + link * 0.4, 0.75 - Math.sin((link / 3) * Math.PI) * 0.28, 0.68], turn: [link % 2 ? Math.PI / 2 : 0, 0, 0] })),
]

const furnaceBull = () => [
  block([1.5, 1.2, 1.9], ironDark, [0, 1.35, -0.2]),
  orb(0.85, rust, [0, 1.75, 0.35], [1.15, 0.9, 0.9]),
  block([0.85, 0.75, 0.75], iron, [0, 1.35, 1.3]),
  block([0.6, 0.38, 0.3], ash, [0, 1.12, 1.72]),
  part(arc(0.17, 0.05, Math.PI * 2, 7), fire, { at: [0, 0.9, 1.9], glow: 1.4 }),
  ...eyes(fire, 0.28, 1.55, 1.7, 0.18, 3.4),
  block([0.9, 0.5, 0.1], ember, [0, 1.2, -1.18], [0, 0, 0], 2.4),
  ...[-0.25, 0, 0.25].map((x) => block([0.1, 0.55, 0.12], ironDark, [x, 1.2, -1.24])),
  part(tube(0.2, 0.26, 0.75, 7), iron, { at: [0, 2.3, -0.65] }),
  orb(0.26, fire, [0, 2.8, -0.75], [1, 1.2, 1], 2.2),
  ...bothSides((side) => [
    spike(mirror(side, [0.38, 1.65, 1.35]), mirror(side, [1.25, 2.05, 1.45]), 0.19, ash),
    spike(mirror(side, [1.2, 2.02, 1.45]), mirror(side, [1.25, 2.55, 2]), 0.14, ash),
    ...[0.5, -0.85].flatMap((z) => [
      block([0.4, 0.85, 0.45], iron, mirror(side, [0.65, 0.55, z])),
      block([0.48, 0.22, 0.55], ash, mirror(side, [0.65, 0.11, z + 0.05])),
    ]),
  ]),
]

const nailGunner = () => [
  part(tube(0.44, 0.52, 0.95, 7), teal, { at: [0, 1.3, 0] }),
  orb(0.34, ash, [0, 2.05, 0.05]),
  block([0.58, 0.3, 0.14], ironDark, [0, 2.05, 0.34]),
  block([0.42, 0.1, 0.06], fire, [0, 2.08, 0.43], [0, 0, 0], 3),
  part(cone(0.46, 0.34, 7), rust, { at: [0, 2.42, 0.02] }),
  ...bothSides((side) => [
    block([0.28, 0.82, 0.34], ironDark, mirror(side, [0.24, 0.41, 0])),
    block([0.36, 0.18, 0.5], leather, mirror(side, [0.24, 0.09, 0.08])),
  ]),
  part(tube(0.36, 0.36, 1, 8), iron, { at: [0, 1.6, -0.62] }),
  orb(0.3, rust, [0, 2.15, -0.62]),
  block([0.42, 0.46, 1.15], ironDark, [0.55, 1.4, 0.6]),
  part(tube(0.11, 0.11, 0.8, 6), ash, { at: [0.55, 1.5, 1.5], turn: [Math.PI / 2, 0, 0] }),
  spike([0.55, 1.5, 1.85], [0.55, 1.5, 2.35], 0.1, fire, 2.6),
  part(tube(0.34, 0.34, 0.24, 8), rust, { at: [0.55, 1, 0.5], turn: [0, 0, Math.PI / 2] }),
  limb([0.45, 1.65, 0], [0.62, 1.35, 0.35], 0.14, 0.12, teal),
  limb([-0.45, 1.65, 0], [0.35, 1.2, 0.8], 0.14, 0.12, teal),
]

const steamHammer = () => [
  ...bothSides((side) => [
    limb(mirror(side, [0.8, 2, -0.1]), mirror(side, [1.3, 0.2, 0.1]), 0.34, 0.3, ironDark),
    block([0.8, 0.34, 1.1], iron, mirror(side, [1.35, 0.17, 0.25])),
    block([0.34, 2.7, 0.4], iron, mirror(side, [0.95, 3.3, -0.2])),
    part(tube(0.2, 0.2, 1.3, 7), ash, { at: mirror(side, [1.35, 3.7, -0.55]) }),
    orb(0.34, '#f0e8e0', mirror(side, [1.45, 4.65, -0.75]), [1, 0.85, 1], 1.15),
  ]),
  part(tube(1.05, 0.9, 1.3, 8), rust, { at: [0, 2.35, -0.1] }),
  ...eyes(fire, 0.34, 2.6, 0.86, 0.22, 3.4),
  block([0.8, 0.3, 0.12], ember, [0, 2.1, 0.84], [0, 0, 0], 2.4),
  block([2.4, 0.5, 0.75], ironDark, [0, 4.75, -0.2]),
  part(tube(0.3, 0.3, 1.5, 7), ash, { at: [0, 4.2, 0.4] }),
  block([1.5, 1.15, 1.35], iron, [0, 3.4, 0.6]),
  block([1.65, 0.3, 1.5], rust, [0, 2.85, 0.6]),
  ...ringOf(4, (angle) => orb(0.12, ash, [Math.sin(angle + 0.78) * 0.75, 3.55, 0.6 + Math.cos(angle + 0.78) * 0.72])),
]

export const hammerPits = {
  swarmling: { build: slagTick, gait: { style: 'scuttle', height: 0.2 } },
  footman: { build: chainThrall, gait: { style: 'lumber', height: 0.18 } },
  charger: { build: furnaceBull, gait: { style: 'gallop', height: 0.5 } },
  shooter: { build: nailGunner, gait: { style: 'hop', height: 0.2 } },
  crusher: { build: steamHammer, gait: { style: 'stomp', height: 0.5 } },
} satisfies Partial<Record<EnemyRole, Creature>>
