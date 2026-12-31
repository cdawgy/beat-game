import { usualEnemies, type Realm } from './realm'
import { eurodance } from '../../music/genres/eurodance/set'

const aisleSpacing = 21
const columnSpacing = 12.5
const poolSpacing = 46

export const burningPalace: Realm = {
  id: 'burningPalace', name: 'The Burning Palace', arenaName: 'The Last Dance Floor', boss: 'royalFamily', bossName: 'The Royal Family',
  set: eurodance, smash: 'breakingPottery', palette: ['#ff9a2a', '#f4eee4', '#ffd25a'],
  twist: 'fallingStars',
  quest: {
    kind: 'lightTheBeacons',
    story: 'The roof is gone and the royal ball goes on. Light the three great braziers and they will have to see you.',
    objective: 'Light the three braziers',
  },
  terrain: ({ calm, rough, second, random }) => {
    const shiftX = random() * poolSpacing
    const shiftZ = random() * aisleSpacing * 2
    const aisleAt = (z: number) => (z + shiftZ) / aisleSpacing
    return {
      deepShare: 0.07, shallowShare: 0.05, mountainShare: 0.13, tallestHill: 2.6, terraces: 3, obstacles: 110,
      wetness: (x, z) => {
        const aisle = aisleAt(z)
        const acrossAisle = Math.abs(aisle - Math.floor(aisle) - 0.5) * aisleSpacing
        const along = (x + shiftX) / poolSpacing
        const alongPool = Math.abs(along - Math.floor(along) - 0.5) * poolSpacing
        const pool = Math.floor(aisle) % 2 === 0 ? Math.min(1 - acrossAisle / 4, (15 - alongPool) / 4) : -1
        return pool + rough(x / 28, z / 28) * 0.15
      },
      ruggedness: (x, z) => {
        const row = Math.round(aisleAt(z))
        const fromRow = (aisleAt(z) - row) * aisleSpacing
        const along = (x + shiftX) / columnSpacing + (row % 3) * 0.33
        const fromColumn = (along - Math.round(along)) * columnSpacing
        const column = 1 - Math.hypot(fromColumn, fromRow) / 3.2
        const curtain = second(x / 55, row * 3.7) > 0.3 ? 1 - Math.abs(fromRow) / 2.4 : -1
        return Math.max(column, curtain) + rough(x / 15 + 30, z / 15) * 0.15
      },
      rise: (x, z) => 0.2 + Math.max(0, calm(x / 62, z / 62 + 17)) * 1.3,
    }
  },
  enemyNames: { swarmling: 'Burnt Page', footman: 'Footman in Ash', charger: 'Lion of State', shooter: 'Candle Bearer', crusher: 'Chandelier' },
  rolesByZone: [['swarmling', 'footman', 'charger', 'shooter'], usualEnemies, usualEnemies],
  rhythm: { charger: { notes: 3, finestGrid: 4 }, shooter: { notes: 5, finestGrid: 2 }, crusher: { notes: 2, finestGrid: 4 }, boss: { notes: 4, finestGrid: 2 } },
  miniBossHealth: 5700, gemWorth: 3.6, bossGold: 40,
}
