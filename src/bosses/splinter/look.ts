import type { Creature } from '../../scene/creatures/creature'
import { arc, part, type Triple } from '../../scene/creatures/parts'
import { joint } from '../../scene/creatures/rig/rig'
import { rig } from './motion'
import { orb, ringOf, spike } from '../../scene/creatures/shapes'

const ice = '#a8f0ff'
const deep = '#4a78d8'
const white = '#ffffff'
const violet = '#b890ff'
const rose = '#ff9ad0'
const sun = '#fff09a'
const centre = 3.6

const out = (angle: number, reach: number, forward = 0): Triple => [Math.sin(angle) * reach, centre + Math.cos(angle) * reach, forward]

const splinter = () => [
  ...joint('core', [
    orb(1.05, white, [0, centre, 0], [1, 1, 0.8], 1.8),
    orb(0.42, '#20306a', [0, centre, 0.82], [1, 1.3, 0.5]),
    orb(0.18, sun, [0, centre, 1.05], [1, 1, 1], 3.4),
    spike([0, centre, 0.6], [0, centre + 0.05, 2.1], 0.28, white, 1.7),
  ]),
  ...ringOf(6, (angle, index) => joint(`point${index}`, [spike(out(angle, 0.7), out(angle, 3.6), 0.55, index % 2 ? ice : violet, 1.25)])).flat(),
  ...ringOf(6, (angle, index) => joint(`thorn${index}`, [spike(out(angle + Math.PI / 6, 0.7), out(angle + Math.PI / 6, 2.4, 0.35), 0.38, deep, 1.3)])).flat(),
  ...joint('halo', [
    ...ringOf(12, (angle, index) => orb(0.17, [rose, sun, '#8affc8'][index % 3], out(angle + Math.PI / 12, 2.55), [1, 1, 1], 2.3)),
    part(arc(3.0, 0.07, Math.PI * 2, 12), violet, { at: [0, centre, -0.3], glow: 1.8 }),
  ]),
  ...ringOf(4, (angle) => spike([Math.sin(angle) * 0.6, centre + Math.cos(angle) * 0.6, -0.2], [Math.sin(angle) * 1.7, centre + Math.cos(angle) * 1.7, -1.7], 0.42, ice, 1.2)),
  spike([0, centre, -0.6], [0, centre, -2.2], 0.6, deep, 1.1),
]

export const look: Creature = { build: splinter, gait: { style: 'hover', height: 0.35, elevation: 0.3 }, scale: 1.15, burst: { colour: '#c8f8ff', glow: 2 }, rig }
