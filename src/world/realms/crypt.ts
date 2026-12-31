import { usualEnemies, type Realm } from './realm'
import { garage } from '../../music/genres/garage/set'

const hallSize = 46
const wallThickness = 3.4

export const crypt: Realm = {
  id: 'crypt', name: 'The Sunken Crypt', arenaName: "The Lich's Throne", boss: 'lich', bossName: 'The Lich',
  set: garage, smash: 'breakingPottery', palette: ['#35e0a0', '#7a3fe0', '#2f7fd0'],
  quest: {
    kind: 'huntTheWardens',
    story: 'Three wardens keep the drowned halls for their Lich. While they walk, his door stays shut.',
    objective: 'Hunt the three wardens',
  },
  terrain: ({ calm, rough, second, random }) => {
    const shiftX = random() * hallSize
    const shiftZ = random() * hallSize
    const luck = Array.from({ length: 256 }, () => random())
    const luckOf = (column: number, row: number, purpose: number) => luck[(column * 31 + row * 57 + purpose * 113) & 255]
    const hallAt = (x: number, z: number) => {
      const across = (x + shiftX + second(x / 40, z / 40) * 4) / hallSize
      const down = (z + shiftZ + second(z / 40 + 8, x / 40) * 4) / hallSize
      const column = Math.floor(across)
      const row = Math.floor(down)
      const fromSideWall = (0.5 - Math.abs(across - column - 0.5)) * hallSize
      const fromEndWall = (0.5 - Math.abs(down - row - 0.5)) * hallSize
      return { column, row, fromSideWall, fromEndWall, sideLine: Math.round(across), endLine: Math.round(down) }
    }
    return {
      deepShare: 0.11, shallowShare: 0.1, mountainShare: 0.12, tallestHill: 2.4, terraces: 2, obstacles: 160,
      wetness: (x, z) => {
        const { column, row, fromSideWall, fromEndWall, sideLine, endLine } = hallAt(x, z)
        const pool = luckOf(column, row, 1) < 0.42 ? (Math.min(fromSideWall, fromEndWall) - 8) / 14 : -1
        const canal = Math.max(luckOf(sideLine, 0, 2) < 0.3 ? 1 - fromSideWall / 4.6 : -1, luckOf(endLine, 0, 3) < 0.3 ? 1 - fromEndWall / 4.6 : -1)
        return Math.max(pool, canal) + rough(x / 24, z / 24) * 0.55
      },
      ruggedness: (x, z) => {
        const { fromSideWall, fromEndWall } = hallAt(x, z)
        const wall = 1 - Math.min(fromSideWall, fromEndWall) / wallThickness
        return Math.max(-1.5, wall) + rough(x / 26 + 70, z / 26) * 1.5
      },
      rise: (x, z) => 0.35 + calm(x / 34, z / 34 + 17) * 0.9,
    }
  },
  enemyNames: { swarmling: 'Bone Rat', footman: 'Skeleton', charger: 'Ghoul', shooter: 'Skeleton Archer', crusher: 'Bone Golem' },
  rolesByZone: [['swarmling', 'footman', 'shooter'], ['swarmling', 'footman', 'shooter', 'charger'], usualEnemies],
  rhythm: { charger: { notes: 2, finestGrid: 2 }, shooter: { notes: 4, finestGrid: 2 }, crusher: { notes: 1, finestGrid: 4 }, boss: { notes: 3, finestGrid: 4 } },
  miniBossHealth: 2700, gemWorth: 2.4, bossGold: 34,
}
