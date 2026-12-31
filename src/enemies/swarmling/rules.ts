import type { EnemyType } from '../enemyType'

export const swarmling: EnemyType = {
  title: 'Swarmling',
  description: 'Rushes you in packs on the beat. A single hit kills it.',
  health: 5, touchDamage: 3, strikeDamage: 0, radius: 0.45, hop: 1.15, shoveability: 1.3, worth: 1, comfortableDistance: 0, mostAtOnce: 170,
  packSize: 7, chance: 0.42,
}
