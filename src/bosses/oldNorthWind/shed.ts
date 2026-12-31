import type { Creature } from '../../scene/creatures/creature'
import { ringOf, rock, spike } from '../../scene/creatures/shapes'
import { cloudDeep, icicle, size } from './shared'

const shedIce = () => [
  ...ringOf(7, (angle, index) => spike([Math.sin(angle) * 1.6, 0.14, Math.cos(angle) * 1.6], [Math.sin(angle + 0.4) * 3, 0.1, Math.cos(angle + 0.4) * 3], 0.2 + (index % 2) * 0.08, index % 2 ? icicle : cloudDeep)),
  ...ringOf(5, (angle) => rock(0.45, cloudDeep, [Math.sin(angle) * 1.4, 0.05, Math.cos(angle) * 1.4], [1.3, 0.25, 1.3])),
]

export const shed: Creature = { build: shedIce, gait: { style: 'hover', height: 0 }, scale: size }
