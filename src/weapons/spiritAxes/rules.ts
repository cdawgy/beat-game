import type { Weapon } from '../../world/arsenalTypes'
import type { Attack } from '../../world/combat'
import { startingFrom } from '../../world/grooves'

export const steadyShare = 0.4

const surgeAxes = ({ battle }: Attack) => {
  battle.axeSurge += Math.PI * (1 - steadyShare)
}

export const spiritAxes: Weapon = {
  name: 'Spirit Axes', rune: 'ᛏ', colour: '#8ff4ff', pair: 'ravensCoin',
  introduction: 'Axes that circle you in time with the bar.',
  evolution: { name: 'Ravenstorm', description: 'The axes fly out and return every bar.', gains: { shots: 2 } },
  base: { damage: 12, size: 1, hitsPerBar: 2, shots: 2, reachThrough: 0 },
  follows: startingFrom('hats', 4),
  upgrades: [
    { text: 'One more axe.', shots: 1 },
    { text: '8 more damage.', damage: 8 },
    { text: 'The axes circle faster.', hitsPerBar: 1 },
    { text: 'The axes are 20% bigger and swing wider.', size: 0.2 },
    { text: 'One more axe.', shots: 1 },
    { text: '12 more damage.', damage: 12 },
    { text: 'The axes circle faster.', hitsPerBar: 1 },
  ],
  attack: surgeAxes,
}
