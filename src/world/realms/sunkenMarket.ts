import type { Realm } from './realm'
import { downtempo } from '../../music/genres/downtempo/set'

const blockSize = 32
const streetHalfWidth = 4.5

export const sunkenMarket: Realm = {
  id: 'sunkenMarket', name: 'The Sunken Market', arenaName: 'The Wedding Square', boss: 'eelBride', twist: 'tide',
  bossName: 'The Eel Bride',
  set: downtempo, smash: 'breakingPottery', palette: ['#ffb02e', '#20c8c0', '#ffe09a'],
  quest: {
    kind: 'huntTheWardens',
    story: 'The market sank on a wedding day, and three wardens still mind the stalls for the bride. She will not come out while they stand.',
    objective: 'Hunt the three wardens',
  },
  terrain: ({ calm, rough, random }) => {
    const turn = random() * Math.PI * 0.5
    const luck = Array.from({ length: 256 }, () => random())
    const luckOf = (column: number, row: number, purpose: number) => luck[(column * 31 + row * 57 + purpose * 113) & 255]
    const blockAt = (x: number, z: number) => {
      const across = (x * Math.cos(turn) + z * Math.sin(turn)) / blockSize
      const down = (z * Math.cos(turn) - x * Math.sin(turn)) / blockSize
      const column = Math.floor(across)
      const row = Math.floor(down)
      const fromSide = (0.5 - Math.abs(across - column - 0.5)) * blockSize
      const fromEnd = (0.5 - Math.abs(down - row - 0.5)) * blockSize
      return { column, row, inside: Math.min(fromSide, fromEnd), sideLine: Math.round(across), endLine: Math.round(down), fromSide, fromEnd }
    }
    const storeys = [0.3, 0.62, 1]
    return {
      deepShare: 0.04, shallowShare: 0.05, mountainShare: 0.08, tallestHill: 3.4, terraces: 3, obstacles: 180,
      wetness: (x, z) => {
        const { sideLine, endLine, fromSide, fromEnd } = blockAt(x, z)
        const canal = Math.max(luckOf(sideLine, 1, 2) < 0.3 ? 1 - fromSide / 5 : -1, luckOf(1, endLine, 3) < 0.3 ? 1 - fromEnd / 5 : -1)
        return canal + rough(x / 26, z / 26) * 0.6
      },
      ruggedness: (x, z) => {
        const { column, row, inside } = blockAt(x, z)
        const house = luckOf(column, row, 4) < 0.45 ? (inside - 10) / 5 : -1
        return house + rough(x / 20 + 70, z / 20) * 0.45
      },
      rise: (x, z) => {
        const { column, row, inside } = blockAt(x, z)
        const storey = inside < streetHalfWidth ? 0.12 : storeys[Math.floor(luckOf(column, row, 5) * storeys.length)]
        return storey + calm(x / 40, z / 40 + 17) * 0.2
      },
    }
  },
  enemyNames: { swarmling: 'Cutpurse Crab', footman: 'Drowned Trader', charger: 'Pike', shooter: 'Lamp Seller', crusher: 'Stall Giant' },
  rolesByZone: [['swarmling', 'shooter', 'footman'], ['swarmling', 'shooter', 'footman', 'crusher'], ['swarmling', 'footman', 'charger', 'shooter', 'crusher']],
  rhythm: { charger: { notes: 2, finestGrid: 4 }, shooter: { notes: 4, finestGrid: 2 }, crusher: { notes: 1, finestGrid: 4 }, boss: { notes: 3, finestGrid: 4 } },
  miniBossHealth: 1550, gemWorth: 1.6, bossGold: 32,
}
