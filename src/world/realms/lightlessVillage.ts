import type { Realm } from './realm'
import { witchHouse } from '../../music/genres/witchHouse/set'

const blockSize = 24
const houseHalfWidth = 4.6

export const lightlessVillage: Realm = {
  id: 'lightlessVillage', name: 'The Lightless Village', arenaName: 'The Snuffed Square', boss: 'lampEater', bossName: 'The Lamp Eater',
  set: witchHouse, smash: 'breakingPottery', palette: ['#ffcf5a', '#8a86a8', '#ff9a3c'],
  quest: {
    kind: 'twist', landmarkCount: 3, landmarkRadius: 10,
    story: 'Every door is shut and every lamp is cold. The Night took the sun, and one small flame is left. You carry it.',
    objective: 'Bring back the light',
  },
  twist: 'carriedLight',
  terrain: ({ calm, rough, second, random }) => {
    const shiftX = random() * blockSize
    const shiftZ = random() * blockSize
    const houseAt = (x: number, z: number) => {
      const across = (x + shiftX + second(x / 60, z / 60) * 7) / blockSize
      const down = (z + shiftZ + second(z / 60 + 8, x / 60) * 7) / blockSize
      return Math.max(Math.abs(across - Math.floor(across) - 0.5), Math.abs(down - Math.floor(down) - 0.5)) * blockSize
    }
    return {
      deepShare: 0.02, shallowShare: 0.07, mountainShare: 0.14, tallestHill: 1.8, terraces: 2, obstacles: 150,
      wetness: (x, z) => rough(x / 36 + 5, z / 36),
      ruggedness: (x, z) => 1 - houseAt(x, z) / houseHalfWidth + rough(x / 18 + 70, z / 18) * 0.5,
      rise: (x, z) => 0.3 + calm(x / 44, z / 44 + 17) * 0.6,
    }
  },
  enemyNames: { swarmling: 'Soot Sprite', footman: 'Faceless Neighbour', charger: 'Black Dog', shooter: 'Candle Thief', crusher: 'Chimney Giant' },
  rolesByZone: [['swarmling', 'footman'], ['swarmling', 'footman', 'shooter'], ['swarmling', 'footman', 'charger', 'shooter', 'crusher']],
  rhythm: { charger: { notes: 1, finestGrid: 4 }, shooter: { notes: 3, finestGrid: 2 }, crusher: { notes: 1, finestGrid: 4 }, boss: { notes: 2, finestGrid: 4 } },
  miniBossHealth: 460, gemWorth: 1, bossGold: 28,
}
