import type { Creature } from '../../scene/creatures/creature'
import { arc, bothSides, cone, part, tube } from '../../scene/creatures/parts'
import { joint, sided } from '../../scene/creatures/rig/rig'
import { rig } from './motion'
import { band, block, limb, mirror, orb, ringOf, sheet, spike } from '../../scene/creatures/shapes'

const cloth = '#60469c'
const clothDark = '#3e2c70'
const crook = '#c8b8e0'
const soul = '#b890ff'

const shadeShepherd = () => [
  ...joint('robe', [part(cone(1.6, 4.2, 9), cloth, { at: [0, 2.2, 0] }), part(tube(0.55, 1, 1, 9), clothDark, { at: [0, 4, 0] })]),
  ...joint('hood', [
    part(cone(0.95, 1.5, 7), clothDark, { at: [0, 5.45, -0.25], turn: [-0.35, 0, 0] }),
    part(arc(0.62, 0.2, Math.PI * 2, 9), cloth, { at: [0, 5, 0.42], stretch: [0.9, 1.15, 1] }),
    orb(0.52, '#0c0818', [0, 5, 0.2], [0.9, 1.1, 0.7]),
    block([0.14, 0.1, 0.08], soul, [-0.17, 5.05, 0.62], [0, 0, 0], 3.2),
    block([0.14, 0.1, 0.08], soul, [0.17, 5.05, 0.62], [0, 0, 0], 3.2),
  ]),
  ...joint('robe', [band(1.35, 0.1, soul, [0, 0.9, 0], 1.5), block([0.24, 2.6, 0.1], crook, [0, 2.6, 1.08], [-0.33, 0, 0])]),
  ...joint('crook', [limb([2.1, 0.1, 0.5], [2.1, 6.6, 0.5], 0.15, 0.13, crook)]),
  ...joint('hook', [part(arc(0.85, 0.15, Math.PI * 1.3, 10), crook, { at: [1.25, 6.6, 0.5] }), orb(0.26, soul, [0.75, 5.8, 0.5], [1, 1.4, 1], 2.2)]),
  ...bothSides((side) => [
    ...joint(sided('arm', side), [
      limb(mirror(side, [0.6, 4.2, 0]), mirror(side, [2, 3.5, 0.5]), 0.34, 0.5, cloth),
      ...[-0.14, 0.1, 0.34].map((spread) => spike(mirror(side, [2, 3.5, 0.55]), mirror(side, [2.15 + spread, 2.85, 0.9]), 0.08, crook)),
    ]),
    ...joint('robe', [sheet([mirror(side, [0.6, 4.5, -0.5]), mirror(side, [2.2, 4.9, -0.9]), mirror(side, [1.8, 3.4, -1.1]), mirror(side, [2.4, 2.2, -1.3]), mirror(side, [1.4, 2, -1.2]), mirror(side, [1.7, 0.3, -1.6]), mirror(side, [0.5, 1, -1])], clothDark)]),
  ]),
  ...joint('flock', ringOf(5, (angle) => [
    orb(0.28, soul, [Math.sin(angle) * 2.7, 1.3, Math.cos(angle) * 2.2], [1, 1.3, 1], 1.5),
    spike([Math.sin(angle) * 2.7, 1.2, Math.cos(angle) * 2.2], [Math.sin(angle) * 3.1, 0.35, Math.cos(angle) * 2.5], 0.2, clothDark),
  ]).flat()),
]

export const look: Creature = { build: shadeShepherd, gait: { style: 'hover', height: 0.3, elevation: 0.2 }, scale: 1.05, burst: { colour: '#b890ff', glow: 1.7 }, rig }
