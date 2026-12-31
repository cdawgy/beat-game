import { usualEnemies, type Realm } from './realm'
import { metal } from '../../music/genres/metal/set'

const gearSpacing = 48
const teeth = 10

export const engineHeart: Realm = {
  id: 'engineHeart', name: 'The Engine Heart', arenaName: 'The Last Bar', boss: 'theEngine', bossName: 'The Engine',
  set: metal, smash: 'burstingLava', palette: ['#f4f8ff', '#ffc848', '#7a8cb8'],
  quest: {
    kind: 'twist', landmarkCount: 3, landmarkRadius: 10,
    story: 'Here the last bar is written, and the great gears are already turning towards it. Change it before they reach the end.',
    objective: 'Rewrite the bar',
  },
  twist: 'runes',
  terrain: ({ calm, rough, ridge, random }) => {
    const shiftX = random() * gearSpacing
    const shiftZ = random() * gearSpacing
    const luck = Array.from({ length: 256 }, () => random())
    const gearAt = (x: number, z: number) => {
      const column = Math.floor((x + shiftX) / gearSpacing)
      const row = Math.floor((z + shiftZ) / gearSpacing)
      const slot = (column * 47 + row * 71) & 255
      const offsetX = x + shiftX - (column + 0.35 + luck[slot] * 0.3) * gearSpacing
      const offsetZ = z + shiftZ - (row + 0.35 + luck[(slot + 85) & 255] * 0.3) * gearSpacing
      const tooth = Math.cos(Math.atan2(offsetX, offsetZ) * teeth + luck[slot] * 6) > 0 ? 2.6 : 0
      return { kind: luck[(slot + 170) & 255], fromMiddle: Math.hypot(offsetX, offsetZ), tooth }
    }
    return {
      deepShare: 0.08, shallowShare: 0.04, mountainShare: 0.11, tallestHill: 3, terraces: 3, obstacles: 95,
      wetness: (x, z) => {
        const { kind, fromMiddle } = gearAt(x, z)
        const moat = kind > 0.62 ? 1 - Math.abs(fromMiddle - 14) / 2.6 : -1
        const pool = kind < 0.14 ? (9 - fromMiddle) / 5 : -1
        return Math.max(-1, moat * (calm(x / 20 + 30, z / 20) > -0.1 ? 1 : -1), pool) + ridge(x / 60, z / 60) * 0.25
      },
      ruggedness: (x, z) => {
        const { kind, fromMiddle, tooth } = gearAt(x, z)
        const gear = kind >= 0.14 ? (6 + kind * 3 + tooth - fromMiddle) / 3 : -1
        return Math.max(-1.2, gear) + rough(x / 30 + 70, z / 30) * 0.2
      },
      rise: (x, z) => 0.35 + calm(x / 44, z / 44 + 17) * 0.7,
    }
  },
  enemyNames: { swarmling: 'Loose Gear', footman: 'Iron Dwarf', charger: 'War Drill', shooter: 'Coil Mage', crusher: 'Gear Titan' },
  rolesByZone: [['swarmling', 'footman', 'charger', 'shooter'], usualEnemies, usualEnemies],
  rhythm: { charger: { notes: 3, finestGrid: 2 }, shooter: { notes: 6, finestGrid: 2 }, crusher: { notes: 2, finestGrid: 4 }, boss: { notes: 5, finestGrid: 2 } },
  miniBossHealth: 10000, gemWorth: 4.6, bossGold: 52,
}
