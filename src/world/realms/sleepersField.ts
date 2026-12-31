import { usualEnemies, type Realm } from './realm'
import { shoegaze } from '../../music/genres/shoegaze/set'

const furrowSpacing = 38

export const sleepersField: Realm = {
  id: 'sleepersField', name: "The Sleepers' Field", arenaName: "The Lullaby's Bed", boss: 'theLullaby', bossName: 'The Lullaby',
  set: shoegaze, smash: 'burstingMushroom', palette: ['#ff9ac8', '#7a70e0', '#ffd0e4'],
  quest: {
    kind: 'twist', landmarkCount: 3, landmarkRadius: 10,
    story: 'A whole people lies asleep among glowing flowers. Someone sang to them, and is singing still. Do not lie down.',
    objective: 'Bring back the light',
  },
  twist: 'carriedLight',
  terrain: ({ calm, rough, second, random }) => {
    const slant = random() * Math.PI
    const furrowAt = (x: number, z: number) => {
      const across = (x * Math.cos(slant) + z * Math.sin(slant) + second(x / 55, z / 55) * 16) / furrowSpacing
      return Math.abs(across - Math.floor(across) - 0.5) * 2
    }
    return {
      deepShare: 0.05, shallowShare: 0.12, mountainShare: 0.07, tallestHill: 3.2, terraces: 3, obstacles: 120,
      wetness: (x, z) => (1 - furrowAt(x, z)) * 0.5 + rough(x / 30, z / 30) * 0.8,
      ruggedness: (x, z) => rough(x / 22 + 90, z / 22) + furrowAt(x, z) * 0.25,
      rise: (x, z) => 0.2 + furrowAt(x, z) * 0.7 + calm(x / 40, z / 40 + 17) * 0.35,
    }
  },
  enemyNames: { swarmling: 'Dream Moth', footman: 'Sleepwalker', charger: 'Night Mare', shooter: 'Sand Man', crusher: 'Pillow Ogre' },
  rolesByZone: [['swarmling', 'footman', 'shooter'], ['swarmling', 'footman', 'shooter', 'crusher'], usualEnemies],
  rhythm: { charger: { notes: 2, finestGrid: 2 }, shooter: { notes: 4, finestGrid: 2 }, crusher: { notes: 1, finestGrid: 4 }, boss: { notes: 3, finestGrid: 4 } },
  miniBossHealth: 2850, gemWorth: 2.4, bossGold: 36,
}
