import { usualEnemies, type Realm } from './realm'
import { electroclash } from '../../music/genres/electroclash/set'

const bay = 24
const mirrorHalfLength = 7.5
const mirrorHalfDepth = 2

export const mirrorHalls: Realm = {
  id: 'mirrorHalls', name: 'The Mirror Halls', arenaName: "The Queen's Dressing Room", boss: 'vainQueen', bossName: 'The Vain Queen',
  set: electroclash, smash: 'breakingIce', palette: ['#ff3fb0', '#dfe6f2', '#8a3fd0'],
  twist: 'echo',
  quest: {
    kind: 'twist', landmarkCount: 3, landmarkRadius: 10,
    story: 'The Queen will only open to a guest who comes in two. Be on one side of the glass while your echo is on the other.',
    objective: 'Stand in two places',
  },
  terrain: ({ calm, random }) => {
    const shiftX = random() * bay
    const shiftZ = random() * bay
    return {
      deepShare: 0, shallowShare: 0, mountainShare: 0.095, tallestHill: 0.7, terraces: 1, obstacles: 120,
      wetness: () => 0,
      ruggedness: (x, z) => {
        const across = (x + shiftX) / bay
        const down = (z + shiftZ) / bay
        const column = Math.floor(across)
        const row = Math.floor(down)
        const offsetX = (across - column - 0.5) * bay
        const offsetZ = (down - row - 0.5) * bay
        const [along, beside] = (column + row) % 2 === 0 ? [offsetX, offsetZ] : [offsetZ, offsetX]
        return Math.min((mirrorHalfDepth - Math.abs(beside)) / mirrorHalfDepth, (mirrorHalfLength - Math.abs(along)) / mirrorHalfDepth)
      },
      rise: (x, z) => 0.3 + calm(x / 50, z / 50 + 17) * 0.5,
    }
  },
  enemyNames: { swarmling: 'Hand Mirror', footman: 'Mannequin', charger: 'Velvet Panther', shooter: 'Lipstick Archer', crusher: 'Wardrobe' },
  rolesByZone: [['footman', 'charger'], ['footman', 'charger', 'shooter', 'swarmling'], usualEnemies],
  rhythm: { charger: { notes: 2, finestGrid: 2 }, shooter: { notes: 4, finestGrid: 2 }, crusher: { notes: 1, finestGrid: 4 }, boss: { notes: 3, finestGrid: 4 } },
  miniBossHealth: 2850, gemWorth: 2.4, bossGold: 36,
}
