import { usualEnemies, type Realm } from './realm'
import { industrial } from '../../music/genres/industrial/set'

const pitSpacing = 36
const beltSpacing = 62

export const hammerPits: Realm = {
  id: 'hammerPits', name: 'The Hammer Pits', arenaName: 'The Press Floor', boss: 'thePress', bossName: 'The Press',
  set: industrial, smash: 'burstingLava', palette: ['#d0642a', '#8a2c2c', '#e0b090'],
  quest: {
    kind: 'soundTheWarDrums',
    story: 'The presses down here were never told to stop. Answer the three war drums and the gate of the pits will give.',
    objective: 'Sound the war drums',
  },
  twist: 'runes',
  terrain: ({ calm, rough, second, ridge, random }) => {
    const shiftX = random() * pitSpacing
    const shiftZ = random() * pitSpacing
    const beltShift = random() * beltSpacing
    const luck = Array.from({ length: 256 }, () => random())
    const pitAt = (x: number, z: number) => {
      const column = Math.floor((x + shiftX) / pitSpacing)
      const row = Math.floor((z + shiftZ) / pitSpacing)
      const slot = (column * 43 + row * 67) & 255
      const centreX = (column + 0.3 + luck[slot] * 0.4) * pitSpacing - shiftX
      const centreZ = (row + 0.3 + luck[(slot + 85) & 255] * 0.4) * pitSpacing - shiftZ
      return { fromMiddle: Math.hypot(x - centreX, z - centreZ), size: 4 + luck[(slot + 170) & 255] * 7 }
    }
    return {
      deepShare: 0.09, shallowShare: 0.05, mountainShare: 0.105, tallestHill: 3.6, terraces: 4, obstacles: 115,
      wetness: (x, z) => {
        const { fromMiddle, size } = pitAt(x, z)
        return Math.max(-1, (size - fromMiddle) / 4) + rough(x / 22, z / 22) * 0.3
      },
      ruggedness: (x, z) => {
        const fromBelt = Math.abs((((z + beltShift + second(x / 70, z / 70) * 9) % beltSpacing) + beltSpacing) % beltSpacing - beltSpacing / 2)
        const spoil = fromBelt < 3 && calm(x / 24 + 40, z / 90) > -0.02 ? 1 : -1
        return Math.max(spoil, ridge(x / 70, z / 70) * 1.3 - 0.45) + rough(x / 30 + 70, z / 30) * 0.3
      },
      rise: (x, z) => 0.45 + calm(x / 40, z / 40 + 17) * 0.8,
    }
  },
  enemyNames: { swarmling: 'Slag Tick', footman: 'Chain Thrall', charger: 'Furnace Bull', shooter: 'Nail Gunner', crusher: 'Steam Hammer' },
  rolesByZone: [['swarmling', 'footman', 'crusher'], ['swarmling', 'footman', 'crusher', 'charger'], usualEnemies],
  rhythm: { charger: { notes: 3, finestGrid: 2 }, shooter: { notes: 5, finestGrid: 2 }, crusher: { notes: 2, finestGrid: 4 }, boss: { notes: 4, finestGrid: 4 } },
  miniBossHealth: 5700, gemWorth: 3.6, bossGold: 40,
}
