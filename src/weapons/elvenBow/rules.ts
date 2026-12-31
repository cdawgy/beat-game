import type { Weapon } from '../../world/arsenalTypes'
import { nearestTo, type Attack } from '../../world/combat'
import { headingBetween } from '../../world/maths'
import { durationScale } from '../../world/relics'

const arrowSeconds = 0.7
const arrowSightDistance = 23

const looseArrows = ({ battle, player, stats, extras }: Attack) => {
  const targets = nearestTo(battle, player.position, arrowSightDistance)
  if (!targets.length) return
  for (let shot = 0; shot < stats.shots + extras; shot++) {
    battle.arrows.push({
      position: { ...player.position },
      heading: headingBetween(player.position, targets[shot % targets.length].position),
      size: stats.size,
      damage: stats.damage,
      hitsLeft: stats.reachThrough + 1,
      secondsLeft: arrowSeconds * durationScale(battle.loadout),
      struck: new Set(),
    })
  }
}

export const elvenBow: Weapon = {
  name: 'Elven Bow', rune: 'ᛉ', colour: '#7dffb0', pair: 'windrunnerQuiver',
  introduction: 'Looses arrows at the nearest enemies.',
  evolution: { name: 'Arrowstorm', description: 'An endless volley on every step of the beat.', gains: { hitsPerBar: 16, shots: 1, reachThrough: 2 } },
  base: { damage: 10, size: 1, hitsPerBar: 4, shots: 1, reachThrough: 0 },
  follows: ({ hats }) => hats,
  upgrades: [
    { text: 'One more arrow in each volley.', shots: 1 },
    { text: 'Two more volleys each bar.', hitsPerBar: 2 },
    { text: 'Arrows pass through one enemy.', reachThrough: 1 },
    { text: '10 more damage.', damage: 10 },
    { text: 'One more arrow in each volley.', shots: 1 },
    { text: 'Two more volleys each bar.', hitsPerBar: 2 },
    { text: 'Arrows pass through two more enemies.', reachThrough: 2 },
  ],
  attack: looseArrows,
}
