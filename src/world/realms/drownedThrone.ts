import { usualEnemies, type Realm } from './realm'
import { acid } from '../../music/genres/acid/set'

const courtSize = 68

export const drownedThrone: Realm = {
  id: 'drownedThrone', name: 'The Drowned Throne', arenaName: "The Tide King's Hall", boss: 'tideKing', twist: 'tide',
  bossName: 'The Tide King',
  set: acid, smash: 'breakingIce', palette: ['#a8ff2a', '#5a3ad0', '#ffd24a'],
  quest: {
    kind: 'twist', landmarkCount: 3, landmarkRadius: 9,
    story: 'Here the king made his promise to the sea, and here he broke it. Ring the last three bells and make him answer for it.',
    objective: 'Ring the drowned bells',
  },
  terrain: ({ calm, rough, random }) => {
    const turn = Math.PI / 4 + (random() - 0.5) * 0.4
    const shiftX = random() * courtSize
    const shiftZ = random() * courtSize
    const wrapped = (value: number) => (((value % courtSize) + courtSize) % courtSize) - courtSize / 2
    const courtAt = (x: number, z: number) => {
      const across = wrapped(x * Math.cos(turn) + z * Math.sin(turn) + shiftX)
      const down = wrapped(z * Math.cos(turn) - x * Math.sin(turn) + shiftZ)
      return { out: Math.max(Math.abs(across), Math.abs(down)), aisle: Math.min(Math.abs(across), Math.abs(down)) }
    }
    const stepHeight = (out: number) => (out < 11 ? 1 : out < 19 ? 0.66 : out < 27 ? 0.34 : 0.06)
    return {
      deepShare: 0.05, shallowShare: 0.05, mountainShare: 0.1, tallestHill: 4.4, terraces: 3, obstacles: 160,
      wetness: (x, z) => (courtAt(x, z).out - 27) / 12 + rough(x / 24, z / 24) * 0.8,
      ruggedness: (x, z) => {
        const { out, aisle } = courtAt(x, z)
        const wall = aisle > 6 ? 1 - Math.abs(out - 23) / 3 : -1
        return Math.max(-1, wall) + rough(x / 28 + 70, z / 28) * 0.9
      },
      rise: (x, z) => stepHeight(courtAt(x, z).out) + calm(x / 36, z / 36 + 17) * 0.16,
    }
  },
  enemyNames: { swarmling: 'Glass Shrimp', footman: 'Palace Guard', charger: 'Shark Page', shooter: 'Urchin Archer', crusher: 'Whale Priest' },
  rolesByZone: [['swarmling', 'footman', 'charger', 'shooter'], usualEnemies, usualEnemies],
  rhythm: { charger: { notes: 3, finestGrid: 2 }, shooter: { notes: 6, finestGrid: 2 }, crusher: { notes: 2, finestGrid: 4 }, boss: { notes: 5, finestGrid: 2 } },
  miniBossHealth: 10000, gemWorth: 4.6, bossGold: 52,
}
