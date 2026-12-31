import { usualEnemies, type Realm } from './realm'
import { flamenco } from '../../music/genres/flamenco/set'

const bedSize = 36

export const venomGardens: Realm = {
  id: 'venomGardens', name: 'The Venom Gardens', arenaName: 'The Rose Court', boss: 'roseMantis', bossName: 'The Rose Mantis',
  set: flamenco, smash: 'burstingMushroom', palette: ['#b4f02c', '#f02cb0', '#8a40d0'],
  twist: 'coils',
  quest: {
    kind: 'twist', landmarkCount: 3, landmarkRadius: 9,
    story: 'The gardeners have planted round three great scales. Hold your ground on each while the coil tries to carry you off.',
    objective: 'Wake the three coils',
  },
  terrain: ({ calm, rough, random }) => {
    const luck = Array.from({ length: 256 }, () => random())
    const luckOf = (column: number, row: number, purpose: number) => luck[(column * 37 + row * 61 + purpose * 97) & 255]
    const bedAt = (x: number, z: number) => {
      const row = Math.floor(z / (bedSize * 0.87))
      const offset = (row & 1) * bedSize * 0.5
      const column = Math.floor((x - offset) / bedSize)
      const dx = x - offset - (column + 0.5) * bedSize - (luckOf(column, row, 1) - 0.5) * 8
      const dz = z - (row + 0.5) * bedSize * 0.87 - (luckOf(column, row, 2) - 0.5) * 8
      return { column, row, distance: Math.hypot(dx, dz), angle: Math.atan2(dx, dz) }
    }
    return {
      deepShare: 0.11, shallowShare: 0.09, mountainShare: 0.11, tallestHill: 2.2, terraces: 2, obstacles: 210,
      wetness: (x, z) => {
        const { column, row, distance } = bedAt(x, z)
        return (luckOf(column, row, 3) < 0.6 ? 1 - distance / 10 : -0.6) + rough(x / 20, z / 20) * 0.35
      },
      ruggedness: (x, z) => {
        const { column, row, distance, angle } = bedAt(x, z)
        const hedge = 1 - Math.abs(distance - 14.5) / 3
        const hasGate = Math.sin(angle * 3 + luckOf(column, row, 4) * 6.3) > 0.45
        return (hasGate ? -0.8 : Math.max(-0.8, hedge)) + rough(x / 16 + 50, z / 16) * 0.5
      },
      rise: (x, z) => 0.4 + calm(x / 28, z / 28 + 17) * 0.8,
    }
  },
  enemyNames: { swarmling: 'Thorn Beetle', footman: 'Gardener', charger: 'Rose Stag', shooter: 'Spitting Lily', crusher: 'Root Ogre' },
  rolesByZone: [['swarmling', 'shooter'], ['swarmling', 'shooter', 'footman', 'charger'], usualEnemies],
  rhythm: { charger: { notes: 2, finestGrid: 2 }, shooter: { notes: 4, finestGrid: 2 }, crusher: { notes: 1, finestGrid: 4 }, boss: { notes: 3, finestGrid: 4 } },
  miniBossHealth: 2850, gemWorth: 2.4, bossGold: 36,
}
