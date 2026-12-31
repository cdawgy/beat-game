import type { EnemyType } from '../enemyType'

export const footman: EnemyType = {
  title: 'Footman',
  description: 'Hops after you in threes and hurts whatever it touches.',
  health: 13, touchDamage: 7, strikeDamage: 0, radius: 0.7, hop: 1, shoveability: 1, worth: 3, comfortableDistance: 0, mostAtOnce: 110,
  packSize: 3, chance: 0.4,
}
