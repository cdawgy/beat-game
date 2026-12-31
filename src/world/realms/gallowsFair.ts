import { usualEnemies, type Realm } from './realm'
import { polka } from '../../music/genres/polka/set'

const laneSpacing = 23
const stallLength = 24

export const gallowsFair: Realm = {
  id: 'gallowsFair', name: 'The Gallows Fair', arenaName: 'The Little Theatre', boss: 'puppetMaster', bossName: 'The Puppet Master',
  set: polka, smash: 'breakingPottery', palette: ['#e8b62c', '#8a3f8c', '#ffe9b0'],
  twist: 'fallingStars',
  quest: {
    kind: 'thinTheHorde',
    story: 'Nobody closed the fair when the stars came. The crowd is still here, on strings. Thin it out and the little theatre will open.',
    objective: 'Thin the fairground crowd',
  },
  terrain: ({ calm, rough, second, random }) => {
    const shift = random() * stallLength
    return {
      deepShare: 0.05, shallowShare: 0.09, mountainShare: 0.15, tallestHill: 1.5, terraces: 1, obstacles: 170,
      wetness: (x, z) => rough(x / 26, z / 26) + second(x / 70 + 4, z / 70) * 0.3,
      ruggedness: (x, z) => {
        const bent = z + second(x / 75, z / 75 + 9) * 16
        const lane = Math.floor(bent / laneSpacing)
        const acrossRow = Math.abs(bent / laneSpacing - lane - 0.5) * laneSpacing
        const along = (x + shift + lane * 11) / stallLength
        const fromGap = Math.abs(along - Math.floor(along) - 0.5) * stallLength
        return Math.min(1 - acrossRow / 3.4, (stallLength / 2 - 4.5 - fromGap) / 3) + rough(x / 17 + 60, z / 17) * 0.4
      },
      rise: (x, z) => 0.3 + calm(x / 44, z / 44 + 17) * 0.8,
    }
  },
  enemyNames: { swarmling: 'Wind-Up Mouse', footman: 'Marionette', charger: 'Hobby Horse', shooter: 'Knife Thrower', crusher: 'Strong Man' },
  rolesByZone: [['swarmling', 'footman', 'shooter'], ['swarmling', 'footman', 'shooter', 'crusher'], usualEnemies],
  rhythm: { charger: { notes: 2, finestGrid: 4 }, shooter: { notes: 4, finestGrid: 2 }, crusher: { notes: 1, finestGrid: 4 }, boss: { notes: 3, finestGrid: 4 } },
  miniBossHealth: 1550, gemWorth: 1.6, bossGold: 32,
}
