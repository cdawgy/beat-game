import type { Weapon } from '../../world/arsenalTypes'
import { nearestTo, strike, type Attack } from '../../world/combat'
import type { Point } from '../../world/maths'
import type { Enemy } from '../../world/state'

const boltReach = 15
const jumpReach = 8

const callLightning = ({ battle, player, stats, isEvolved, extras, events }: Attack) => {
  const struck = new Set<Enemy>()
  const starts = nearestTo(battle, player.position, boltReach * stats.size).slice(0, 8).sort(() => Math.random() - 0.5)
  const jumpFrom = (from: Point, enemy: Enemy, jumpsLeft: number) => {
    struck.add(enemy)
    events.bolts.push({ from: { ...from }, to: { ...enemy.position } })
    strike(battle, enemy, from, stats.damage, 3, events)
    if (jumpsLeft <= 0 || struck.size > 45) return
    nearestTo(battle, enemy.position, jumpReach * stats.size, (other) => !struck.has(other))
      .slice(0, isEvolved ? 2 : 1)
      .forEach((next) => !struck.has(next) && jumpFrom(enemy.position, next, jumpsLeft - 1))
  }
  starts.slice(0, stats.shots + extras).forEach((enemy) => !struck.has(enemy) && jumpFrom(player.position, enemy, stats.reachThrough))
}

export const stormTome: Weapon = {
  name: 'Storm Tome', rune: 'ᛋ', colour: '#9db4ff', pair: 'mirrorRune',
  introduction: 'Lightning that jumps from enemy to enemy.',
  evolution: { name: 'Tempest', description: 'Every jump splits in two.' },
  base: { damage: 14, size: 1, hitsPerBar: 2, shots: 1, reachThrough: 2 },
  follows: ({ hook }) => hook,
  upgrades: [
    { text: 'Lightning jumps one more time.', reachThrough: 1 },
    { text: 'One more bolt each bar.', hitsPerBar: 1 },
    { text: '10 more damage.', damage: 10 },
    { text: 'Two bolts strike at once.', shots: 1 },
    { text: 'Lightning jumps two more times.', reachThrough: 2 },
    { text: 'One more strike each bar.', hitsPerBar: 1 },
    { text: '14 more damage.', damage: 14 },
  ],
  attack: callLightning,
}
