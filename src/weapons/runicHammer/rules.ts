import type { Weapon } from '../../world/arsenalTypes'
import type { Attack } from '../../world/combat'
import { stepsPerBar } from '../../world/rhythm'

const hammerReach = 6
const quakeReach = 27

const slamHammer = ({ battle, player, stats, step, bar, isEvolved, extras }: Attack) => {
  const isQuake = isEvolved && step === 0
  const wave = { reach: isQuake ? quakeReach : hammerReach * stats.size, damage: stats.damage * (isQuake ? 2.5 : 1) }
  for (let echo = 0; echo <= extras; echo++) {
    battle.shockwaves.push({ ...wave, damage: wave.damage * (echo ? 0.6 : 1), origin: { ...player.position }, radius: 0.5, startsAtBar: bar + echo / stepsPerBar, struck: new Set() })
  }
}

export const runicHammer: Weapon = {
  name: 'Runic Hammer', rune: 'ᚦ', colour: '#ffb347', pair: 'giantsBelt',
  introduction: 'Slams the ground in a ring around you.',
  evolution: { name: 'Worldbreaker', description: 'A quake crosses the whole screen on beat one.' },
  base: { damage: 10, size: 1, hitsPerBar: 2, shots: 1, reachThrough: 0 },
  follows: ({ kick }) => kick,
  upgrades: [
    { text: 'One more slam each bar.', hitsPerBar: 1 },
    { text: 'The ring reaches 20% further.', size: 0.2 },
    { text: 'One more slam each bar.', hitsPerBar: 1 },
    { text: '10 more damage.', damage: 10 },
    { text: 'The ring reaches 25% further.', size: 0.25 },
    { text: 'Two more slams each bar.', hitsPerBar: 2 },
    { text: '20 more damage.', damage: 20 },
  ],
  attack: slamHammer,
}
