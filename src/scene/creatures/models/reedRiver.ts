import { arc, bothSides, part, tube } from '../parts'
import type { Creature } from '../creature'
import { block, eyes, limb, mirror, orb, rock, sheet, spike } from '../shapes'
import type { EnemyRole } from '../../../world/state'

const grey = '#b4bcc4'
const greyDark = '#78808e'
const pale = '#e4e6e0'
const reed = '#d8bc7c'
const reedDark = '#96784e'
const cattail = '#74483a'
const hide = '#c4b498'
const hideDark = '#8a7a6a'
const hippo = '#a8909c'
const hippoDark = '#6c5a6c'
const maw = '#4a2c40'
const gold = '#ffe07a'
const aqua = '#5fe8d8'

const greyFrog = () => [
  rock(0.34, grey, [0, 0.35, -0.05], [1.15, 0.7, 1.1]),
  block([0.52, 0.1, 0.22], pale, [0, 0.26, 0.3]),
  ...bothSides((side) => [
    orb(0.15, grey, mirror(side, [0.21, 0.6, 0.16])),
    orb(0.085, gold, mirror(side, [0.23, 0.67, 0.25]), [1, 1, 1], 2.8),
    limb(mirror(side, [0.25, 0.35, -0.2]), mirror(side, [0.68, 0.4, 0.02]), 0.11, 0.08, greyDark),
    limb(mirror(side, [0.68, 0.4, 0.02]), mirror(side, [0.58, 0.05, -0.4]), 0.08, 0.05, greyDark),
    block([0.24, 0.05, 0.3], pale, mirror(side, [0.66, 0.04, -0.3]), [0, side * 0.5, 0]),
    limb(mirror(side, [0.24, 0.28, 0.2]), mirror(side, [0.36, 0.04, 0.42]), 0.06, 0.04, greyDark),
  ]),
]

const reedMan = () => [
  ...bothSides((side) => [
    ...[-0.07, 0.07].map((x) => limb(mirror(side, [0.16 + x, 0.9, 0]), mirror(side, [0.24 + x * 1.8, 0.04, x]), 0.06, 0.05, reedDark)),
    ...[-0.1, 0.08].map((y) => limb(mirror(side, [0.3, 1.5 + y, 0]), mirror(side, [0.85, 1.1 + y * 2, 0.2]), 0.055, 0.03, reed)),
  ]),
  ...[[-0.18, 0], [0.18, 0], [0, 0.17], [0, -0.17], [0, 0]].map(([x, z]) => limb([x * 0.6, 0.8, z * 0.6], [x * 1.25, 1.75, z * 1.25], 0.1, 0.11, reed)),
  part(tube(0.27, 0.27, 0.12, 8), cattail, { at: [0, 1.1, 0] }),
  part(tube(0.34, 0.3, 0.11, 8), cattail, { at: [0, 1.55, 0] }),
  orb(0.24, reed, [0, 1.97, 0], [1, 0.9, 1]),
  ...eyes(aqua, 0.1, 2, 0.23, 0.09, 3),
  ...[[-0.42, 2.55], [0, 2.8], [0.4, 2.45]].flatMap(([x, y]) => [
    limb([x * 0.3, 2.05, -0.05], [x, y, -0.15], 0.025, 0.025, reedDark),
    limb([x * 0.85, y - 0.2, -0.13], [x * 1.12, y + 0.18, -0.17], 0.1, 0.1, cattail),
  ]),
]

const dryCrocodile = () => [
  rock(0.5, hide, [0, 0.55, -0.1], [1, 0.62, 1.55]),
  rock(0.32, hide, [0, 0.55, 0.85], [1.1, 0.7, 1]),
  block([0.46, 0.18, 1.05], hide, [0, 0.6, 1.5]),
  block([0.4, 0.12, 0.98], hideDark, [0, 0.34, 1.45], [0.1, 0, 0]),
  orb(0.15, hide, [0, 0.66, 2]),
  ...[1.2, 1.45, 1.7, 1.95].flatMap((z) => [-0.22, 0.22].map((x) => spike([x, 0.54, z], [x * 1.05, 0.36, z], 0.04, pale))),
  ...bothSides((side) => [
    orb(0.13, hideDark, mirror(side, [0.21, 0.8, 0.98])),
    orb(0.075, gold, mirror(side, [0.23, 0.9, 1.02]), [1, 1, 1], 3),
    ...[0.45, -0.65].flatMap((z) => [
      limb(mirror(side, [0.35, 0.52, z]), mirror(side, [0.82, 0.4, z - 0.05]), 0.14, 0.11, hideDark),
      limb(mirror(side, [0.82, 0.4, z - 0.05]), mirror(side, [0.9, 0.05, z + 0.18]), 0.11, 0.09, hideDark),
      block([0.24, 0.08, 0.3], hide, mirror(side, [0.92, 0.04, z + 0.3])),
    ]),
  ]),
  limb([0, 0.55, -0.75], [0.12, 0.42, -1.65], 0.36, 0.2, hide),
  limb([0.12, 0.42, -1.65], [-0.18, 0.28, -2.45], 0.2, 0.05, hide),
  ...[0.55, 0.15, -0.25, -0.65, -1.05, -1.45, -1.85].flatMap((z, index) => [-0.13, 0.13].map((x) => spike([x, 0.82 - index * 0.055, z], [x * 1.5, 1.12 - index * 0.07, z - 0.14], 0.09, hideDark))),
]

const heronArcher = () => [
  ...bothSides((side) => [
    limb(mirror(side, [0.14, 1.1, -0.05]), mirror(side, [0.2, 0.55, -0.22]), 0.04, 0.035, reedDark),
    limb(mirror(side, [0.2, 0.55, -0.22]), mirror(side, [0.22, 0.03, 0.02]), 0.035, 0.03, reedDark),
    spike(mirror(side, [0.22, 0.05, 0.02]), mirror(side, [0.32, 0.02, 0.36]), 0.04, reedDark),
    sheet([mirror(side, [0.16, 1.4, -0.05]), mirror(side, [0.7, 1.62, -0.2]), mirror(side, [1.2, 1.42, -0.5]), mirror(side, [0.78, 1.3, -0.55]), mirror(side, [0.86, 1.18, -0.8]), mirror(side, [0.14, 1.15, -0.45])], greyDark),
  ]),
  orb(0.28, pale, [0, 1.3, -0.15], [0.85, 0.9, 1.35]),
  spike([0, 1.3, -0.4], [0, 1.1, -0.95], 0.15, greyDark),
  limb([0, 1.4, 0.1], [0, 1.72, 0.3], 0.08, 0.065, pale),
  limb([0, 1.72, 0.3], [0, 2.12, 0.14], 0.065, 0.06, pale),
  orb(0.15, pale, [0, 2.18, 0.2]),
  spike([0, 2.16, 0.3], [0, 2.02, 0.95], 0.07, gold, 1.5),
  spike([0, 2.3, 0.14], [0, 2.45, -0.4], 0.05, greyDark),
  ...eyes(aqua, 0.11, 2.22, 0.3, 0.07, 3),
  limb([-0.25, 1.35, 0], [-0.52, 1.35, 0.55], 0.05, 0.035, pale),
  part(arc(0.55, 0.035, Math.PI, 9), cattail, { at: [-0.52, 1.35, 0.55], turn: [0, -Math.PI / 2, -Math.PI / 2] }),
  limb([-0.52, 0.82, 0.55], [-0.52, 1.88, 0.55], 0.012, 0.012, pale, 1.6),
  limb([-0.52, 1.35, 0.3], [-0.52, 1.35, 1.25], 0.022, 0.022, reed),
  spike([-0.52, 1.35, 1.22], [-0.52, 1.35, 1.48], 0.07, aqua, 2.4),
]

const hungryHippo = () => [
  rock(1.2, hippo, [0, 1.35, -0.65], [1.1, 0.95, 1.2]),
  rock(0.95, hippo, [0, 1.4, 0.35], [1.15, 0.95, 0.9]),
  block([1.7, 0.6, 1.3], hippo, [0, 2.05, 1.45], [-0.28, 0, 0]),
  block([1.45, 0.34, 1.3], hippoDark, [0, 0.72, 1.55], [0.14, 0, 0]),
  block([1.3, 0.1, 1.05], maw, [0, 0.93, 1.55], [0.14, 0, 0]),
  block([1.25, 0.8, 0.3], maw, [0, 1.35, 0.95]),
  orb(0.3, '#ffe07a', [0, 1.3, 1.1], [1, 0.8, 0.5], 1.7),
  ...bothSides((side) => [
    orb(0.3, hippo, mirror(side, [0.48, 2.45, 1.95]), [1, 0.8, 1]),
    orb(0.09, maw, mirror(side, [0.48, 2.62, 2.1])),
    orb(0.24, hippo, mirror(side, [0.62, 2.45, 0.9])),
    orb(0.13, aqua, mirror(side, [0.66, 2.55, 1.08]), [1, 1, 1], 3.2),
    spike(mirror(side, [0.66, 2.3, 0.45]), mirror(side, [0.92, 2.85, 0.3]), 0.17, hippoDark),
    spike(mirror(side, [0.55, 0.85, 2.05]), mirror(side, [0.68, 1.65, 2.2]), 0.15, pale),
    spike(mirror(side, [0.62, 1.85, 1.95]), mirror(side, [0.62, 1.3, 2.05]), 0.13, pale),
    ...[0.5, -1.2].flatMap((z) => [
      part(tube(0.42, 0.36, 0.9, 7), hippoDark, { at: [side * 0.95, 0.5, z] }),
      ...[-0.2, 0.02, 0.24].map((x) => rock(0.11, pale, mirror(side, [0.95 + x, 0.1, z + 0.36]))),
    ]),
  ]),
  ...[-0.18, 0.18].map((x) => block([0.2, 0.3, 0.16], pale, [x, 1.05, 2.12])),
  limb([0, 1.6, -1.9], [0, 1.1, -2.25], 0.12, 0.06, hippoDark),
]

export const reedRiver = {
  swarmling: { build: greyFrog, gait: { style: 'hop', height: 0.6 } },
  footman: { build: reedMan, gait: { style: 'hop', height: 0.4 } },
  charger: { build: dryCrocodile, gait: { style: 'scuttle', height: 0.2 } },
  shooter: { build: heronArcher, gait: { style: 'flutter', height: 0.25, elevation: 0.2 }, wings: { root: 0.2, floor: 1.1, strength: 0.8 } },
  crusher: { build: hungryHippo, gait: { style: 'stomp', height: 0.25 } },
} satisfies Partial<Record<EnemyRole, Creature>>
