import { arc, bothSides, cone, part, tube } from '../parts'
import type { Creature } from '../creature'
import { block, eyes, limb, mirror, orb, ringOf, rock, sheet, spike } from '../shapes'
import type { EnemyRole } from '../../../world/state'

const ash = '#c4bab2'
const ashDark = '#8c8084'
const cream = '#e8dcc4'
const bark = '#b09c86'
const barkDark = '#76665c'
const ochre = '#e8bc70'
const char = '#2c2228'
const glowOrange = '#ffa94d'
const firefly = '#d8ff7a'

const weaverBird = () => [
  orb(0.22, cream, [0, 0.95, 0], [0.9, 0.85, 1.25]),
  orb(0.17, ash, [0, 1.1, 0.25]),
  spike([0, 1.08, 0.38], [0, 1.02, 0.68], 0.08, glowOrange, 1.4),
  block([0.3, 0.08, 0.06], char, [0, 1.13, 0.38]),
  ...eyes(firefly, 0.08, 1.16, 0.4, 0.07, 3),
  ...bothSides((side) => [
    sheet([mirror(side, [0.14, 1.02, 0.12]), mirror(side, [0.5, 1.12, 0.26]), mirror(side, [0.86, 1.08, 0.02]), mirror(side, [0.6, 1.04, -0.12]), mirror(side, [0.66, 1.02, -0.32]), mirror(side, [0.14, 1, -0.18])], ashDark),
    spike(mirror(side, [0.08, 0.82, 0.04]), mirror(side, [0.14, 0.55, 0.14]), 0.03, barkDark),
  ]),
  ...[-0.16, 0, 0.16].map((x) => spike([x * 0.3, 0.98, -0.22], [x * 1.6, 0.98, -0.68], 0.07, barkDark)),
]

const barkMask = () => [
  ...bothSides((side) => [
    limb(mirror(side, [0.14, 0.75, 0]), mirror(side, [0.24, 0.05, 0.06]), 0.08, 0.06, barkDark),
    limb(mirror(side, [0.42, 1.25, 0]), mirror(side, [0.76, 0.85, 0.2]), 0.07, 0.05, barkDark),
    spike(mirror(side, [0.76, 0.85, 0.2]), mirror(side, [0.82, 1.75, 0.3]), 0.05, cream),
  ]),
  part(tube(0.52, 0.52, 0.2, 8), bark, { at: [0, 1.4, 0], turn: [Math.PI / 2 - 0.3, 0, 0], stretch: [1, 1.5, 1] }),
  part(arc(0.52, 0.06, Math.PI * 2, 12), cream, { at: [0, 1.43, 0.1], turn: [-0.3, 0, 0], stretch: [1, 1.45, 1] }),
  block([0.13, 0.75, 0.14], cream, [0, 1.48, 0.21], [-0.3, 0, 0]),
  ...bothSides((side) => [
    block([0.25, 0.09, 0.08], glowOrange, mirror(side, [0.23, 1.58, 0.18]), [-0.3, 0, side * 0.3], 2.6),
    block([0.34, 0.09, 0.09], char, mirror(side, [0.24, 1.73, 0.14]), [-0.3, 0, side * 0.35]),
    block([0.2, 0.07, 0.06], ochre, mirror(side, [0.28, 1.3, 0.26]), [-0.3, 0, side * -0.4]),
  ]),
  block([0.3, 0.13, 0.08], char, [0, 0.98, 0.35], [-0.3, 0, 0]),
  ...[-0.4, -0.2, 0, 0.2, 0.4].map((x, index) => spike([x * 0.8, 2.05 - Math.abs(x) * 0.4, -0.2], [x * 1.7, 2.65 - Math.abs(x) * 0.6, -0.4], 0.09, index % 2 ? ochre : cream)),
]

const greyWarthog = () => [
  rock(0.6, ashDark, [0, 0.85, -0.35], [0.95, 0.85, 1.3]),
  rock(0.56, ashDark, [0, 0.95, 0.35], [1.05, 0.95, 0.9]),
  rock(0.4, ash, [0, 0.82, 0.95], [1, 0.85, 1.05]),
  block([0.42, 0.34, 0.6], ash, [0, 0.66, 1.38], [0.25, 0, 0]),
  part(tube(0.22, 0.22, 0.12, 8), bark, { at: [0, 0.58, 1.7], turn: [Math.PI / 2 + 0.25, 0, 0] }),
  ...eyes(glowOrange, 0.24, 0.98, 1.24, 0.1, 3),
  ...bothSides((side) => [
    limb(mirror(side, [0.18, 0.58, 1.5]), mirror(side, [0.54, 0.62, 1.66]), 0.09, 0.07, cream),
    limb(mirror(side, [0.54, 0.62, 1.66]), mirror(side, [0.58, 1.08, 1.56]), 0.07, 0.02, cream),
    spike(mirror(side, [0.3, 1.1, 0.85]), mirror(side, [0.62, 1.38, 0.72]), 0.12, ashDark),
    orb(0.1, ash, mirror(side, [0.42, 0.78, 1.12])),
    ...[0.45, -0.65].flatMap((z) => [
      limb(mirror(side, [0.36, 0.7, z]), mirror(side, [0.42, 0.12, z + 0.08]), 0.15, 0.08, barkDark),
      block([0.2, 0.12, 0.24], char, mirror(side, [0.42, 0.07, z + 0.12])),
    ]),
  ]),
  ...[0.95, 0.6, 0.25, -0.1, -0.45].map((z, index) => spike([0, 1.25 + (index < 2 ? 0 : 0.05), z], [0, 1.9 - index * 0.1, z - 0.3], 0.13, ochre)),
  limb([0, 1.05, -1], [0, 1.75, -1.3], 0.06, 0.04, barkDark),
  orb(0.13, ochre, [0, 1.85, -1.32]),
]

const slingshotMonkey = () => [
  rock(0.3, ash, [0, 0.95, -0.1], [1, 1.15, 0.85]),
  orb(0.3, ash, [0, 1.5, 0.08]),
  orb(0.22, cream, [0, 1.47, 0.25], [1, 1, 0.7]),
  ...eyes(glowOrange, 0.09, 1.55, 0.44, 0.08, 3),
  ...bothSides((side) => [
    part(tube(0.15, 0.15, 0.07, 8), cream, { at: [side * 0.36, 1.56, 0], turn: [Math.PI / 2, 0, 0] }),
    limb(mirror(side, [0.18, 0.75, -0.1]), mirror(side, [0.45, 0.45, 0.15]), 0.1, 0.07, ashDark),
    limb(mirror(side, [0.45, 0.45, 0.15]), mirror(side, [0.36, 0.05, 0]), 0.07, 0.05, ashDark),
  ]),
  limb([-0.25, 1.15, 0], [-0.6, 1.4, 0.35], 0.09, 0.06, ashDark),
  limb([-0.6, 1.4, 0.35], [-0.5, 1.6, 0.8], 0.06, 0.05, ash),
  limb([0.25, 1.15, 0], [0.55, 0.95, 0.1], 0.09, 0.06, ashDark),
  limb([0.55, 0.95, 0.1], [0.05, 1.35, 0.35], 0.06, 0.05, ash),
  limb([-0.5, 1.35, 0.85], [-0.5, 1.75, 0.85], 0.07, 0.07, barkDark),
  ...[-1, 1].map((side) => limb([-0.5, 1.75, 0.85], [-0.5 + side * 0.34, 2.3, 0.85], 0.06, 0.05, barkDark)),
  ...[-1, 1].map((side) => limb([-0.5 + side * 0.34, 2.28, 0.85], [0.05, 1.38, 0.38], 0.022, 0.022, cream, 1.4)),
  orb(0.12, firefly, [0.02, 1.36, 0.36], [1, 1, 1], 2.6),
  limb([0, 0.75, -0.35], [0, 0.45, -0.95], 0.07, 0.06, ashDark),
  part(arc(0.36, 0.06, Math.PI * 1.5, 10), ashDark, { at: [0, 0.82, -1.08], turn: [0, Math.PI / 2, 0] }),
]

const baobabStump = () => [
  part(tube(0.95, 1.25, 1.2, 9), bark, { at: [0, 1, 0] }),
  part(tube(0.7, 0.95, 1, 9), bark, { at: [0, 2.1, 0] }),
  part(tube(0.78, 0.7, 0.28, 9), barkDark, { at: [0, 2.72, 0] }),
  part(tube(0.6, 0.6, 0.05, 9), char, { at: [0, 2.87, 0] }),
  orb(0.36, glowOrange, [0, 2.8, 0], [1, 0.4, 1], 1.8),
  ...ringOf(5, (angle) => {
    const out = (reach: number, height: number): [number, number, number] => [Math.sin(angle + 0.3) * reach, height, Math.cos(angle + 0.3) * reach]
    return [limb(out(0.6, 2.6), out(1.35, 3.2), 0.2, 0.12, barkDark), limb(out(1.35, 3.2), out(1.35, 3.75), 0.1, 0.05, ashDark), limb(out(1.35, 3.2), out(1.9, 3.35), 0.09, 0.04, ashDark)]
  }).flat(),
  block([0.6, 0.75, 0.2], char, [0, 1.05, 1.13], [-0.14, 0, 0]),
  ...[-0.17, 0.17].map((x) => spike([x, 1.45, 1.18], [x, 1.1, 1.26], 0.1, cream)),
  spike([0, 0.65, 1.3], [0, 0.98, 1.32], 0.11, cream),
  ...bothSides((side) => [
    orb(0.17, glowOrange, mirror(side, [0.38, 1.9, 0.82]), [1, 0.75, 0.7], 3),
    block([0.55, 0.16, 0.2], barkDark, mirror(side, [0.4, 2.14, 0.82]), [0, 0, side * 0.35]),
    limb(mirror(side, [0.9, 1.9, 0.1]), mirror(side, [1.75, 1.3, 0.6]), 0.3, 0.24, bark),
    rock(0.42, barkDark, mirror(side, [1.82, 1.05, 0.75]), [1, 1.1, 1]),
    ...[0.9, -0.8].flatMap((z) => [
      limb(mirror(side, [0.75, 0.65, z * 0.6]), mirror(side, [1.35, 0.2, z]), 0.32, 0.2, barkDark),
      spike(mirror(side, [1.35, 0.2, z]), mirror(side, [1.95, 0.02, z * 1.35]), 0.17, ashDark),
    ]),
  ]),
  ...[0.8, 2.3, 4, 5.3].map((angle) => part(cone(0.13, 0.3, 4), ash, { at: [Math.sin(angle) * 1.05, 1.5, Math.cos(angle) * 1.05], turn: [0, angle, 0] })),
]

export const baobabRoad = {
  swarmling: { build: weaverBird, gait: { style: 'flutter', height: 0.35, elevation: 0.3 }, wings: { root: 0.14, floor: 0.8, strength: 1 } },
  footman: { build: barkMask, gait: { style: 'hop', height: 0.45 } },
  charger: { build: greyWarthog, gait: { style: 'gallop', height: 0.4 } },
  shooter: { build: slingshotMonkey, gait: { style: 'scuttle', height: 0.3 } },
  crusher: { build: baobabStump, gait: { style: 'stomp', height: 0.3 } },
} satisfies Partial<Record<EnemyRole, Creature>>
