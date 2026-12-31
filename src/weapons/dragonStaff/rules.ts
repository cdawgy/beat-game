import type { Weapon } from '../../world/arsenalTypes'
import { strike, type Attack } from '../../world/combat'
import { distanceBetween } from '../../world/maths'
import type { Enemy } from '../../world/state'

const flameLength = 9.5
const flameHalfAngle = 0.5

const breatheFire = ({ battle, player, stats, bar, isEvolved, extras, events }: Attack) => {
  const jets = stats.shots + extras
  const length = flameLength * stats.size
  const start = isEvolved ? bar * Math.PI * 3 : player.facing
  const burned = new Set<Enemy>()
  for (let jet = 0; jet < jets; jet++) {
    const angle = start + (jet / jets) * Math.PI * 2
    events.flames.push({ from: { ...player.position }, heading: { x: Math.sin(angle), z: Math.cos(angle) }, length })
    for (const enemy of battle.enemies) {
      const distance = distanceBetween(enemy.position, player.position)
      if (burned.has(enemy) || distance > length + 0.6) continue
      const direction = Math.atan2(enemy.position.x - player.position.x, enemy.position.z - player.position.z)
      const apart = Math.abs(Math.atan2(Math.sin(direction - angle), Math.cos(direction - angle)))
      if (apart > flameHalfAngle && distance > 1.8) continue
      burned.add(enemy)
      strike(battle, enemy, player.position, stats.damage, 6, events)
    }
  }
}

export const dragonStaff: Weapon = {
  name: 'Dragon Staff', rune: 'ᚲ', colour: '#ff7038', pair: 'emberHeart',
  introduction: 'Breathes a jet of fire the way you are facing.',
  evolution: { name: 'Wyrmfire', description: 'Flames sweep all the way around you.', gains: { shots: 1 } },
  base: { damage: 16, size: 1, hitsPerBar: 2, shots: 1, reachThrough: 0 },
  follows: ({ snare }) => snare,
  upgrades: [
    { text: '8 more damage.', damage: 8 },
    { text: 'One more jet each bar.', hitsPerBar: 1 },
    { text: 'The flame is 20% bigger.', size: 0.2 },
    { text: 'A second jet fires behind you.', shots: 1 },
    { text: 'One more jet each bar.', hitsPerBar: 1 },
    { text: '12 more damage.', damage: 12 },
    { text: 'Two more jets each bar.', hitsPerBar: 2 },
  ],
  attack: breatheFire,
}
