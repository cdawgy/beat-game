import type { Creature } from '../../scene/creatures/creature'
import { bothSides, part, tube } from '../../scene/creatures/parts'
import { joint, sided } from '../../scene/creatures/rig/rig'
import { rig } from './motion'
import { block, limb, mirror, orb, spike } from '../../scene/creatures/shapes'

const iron = '#8c8890'
const ironDark = '#48444e'
const rust = '#c86830'
const rustDark = '#80381c'
const ash = '#e0ccb4'
const fire = '#ffb030'
const ember = '#ff6a20'

const press = () => [
  part(tube(0.95, 1.1, 1.2, 8), rustDark, { at: [0, 3.2, -0.6] }),
  block([1.7, 4.6, 0.8], ironDark, [0, 3.6, -1.1]),
  block([5.6, 0.75, 1], iron, [0, 6.2, -0.7]),
  ...joint('heart', [orb(0.95, ember, [0, 3.5, 0.15], [1, 1.1, 0.7], 2.4), ...[-0.5, 0, 0.5].map((x) => block([0.16, 2, 0.16], ironDark, [x, 3.5, 0.95]))]),
  ...joint('head', [
    block([2.2, 1.3, 1.4], iron, [0, 5.15, 0.1]),
    block([1.5, 0.3, 0.1], fire, [0, 5.3, 0.84], [0, 0, 0], 3.4),
    block([2.35, 0.36, 1.55], rust, [0, 5.95, 0.1]),
  ]),
  ...bothSides((side) => [
    ...joint(sided('plate', side), [
      block([0.55, 3.4, 3.4], rust, mirror(side, [3.1, 3.4, 0.7])),
      block([0.3, 3.7, 3.7], ironDark, mirror(side, [3.5, 3.4, 0.7])),
      ...[-0.9, 0.3, 1.5].flatMap((z) => [2.3, 4.5].map((height) => spike(mirror(side, [2.9, height, z + 0.4]), mirror(side, [2.1, height, z + 0.4]), 0.34, ash))),
      block([0.16, 0.34, 2.8], fire, mirror(side, [3.68, 3.4, 0.7]), [0, 0, 0], 2.4),
    ]),
    ...joint(sided('arm', side), [
      limb(mirror(side, [2.2, 6.1, -0.7]), mirror(side, [3.3, 4.9, 0.1]), 0.4, 0.34, iron),
      part(tube(0.28, 0.28, 2.4, 8), ash, { at: mirror(side, [2, 3.6, 0.2]), turn: [0, 0, Math.PI / 2] }),
    ]),
    ...joint(sided('leg', side), [limb(mirror(side, [1.1, 2.8, -0.7]), mirror(side, [2, 0.3, 0]), 0.55, 0.45, ironDark), block([1.5, 0.55, 2], iron, mirror(side, [2.1, 0.28, 0.35]))]),
    ...joint('chimneys', [part(tube(0.42, 0.55, 1.6, 8), rustDark, { at: mirror(side, [1.6, 7.2, -0.8]) }), orb(0.6, ash, mirror(side, [1.75, 8.5, -1]), [1, 0.8, 1], 1.1)]),
  ]),
]

export const look: Creature = { build: press, gait: { style: 'stomp', height: 0.45 }, burst: { colour: '#ff8a30', glow: 1.8 }, rig }
