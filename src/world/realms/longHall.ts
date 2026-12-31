import { usualEnemies, type Realm } from './realm'
import { krautrock } from '../../music/genres/krautrock/set'

const laneWidth = 36
const wallThickness = 2.8
const bayLength = 30
const doorLength = 14

export const longHall: Realm = {
  id: 'longHall', name: 'The Long Hall', arenaName: 'The Last Siding', boss: 'oldLocomotive', bossName: 'The Old Locomotive',
  set: krautrock, smash: 'splinteringWood', palette: ['#ff9a2e', '#8a93a6', '#ffe2b0'],
  quest: {
    kind: 'twist', landmarkCount: 3, landmarkRadius: 10,
    story: 'The dwarves wrote their world on this floor, and somebody has written its last bar. Three great dials still hold the hall to the old tune.',
    objective: 'Rewrite the bar',
  },
  twist: 'runes',
  terrain: ({ calm, rough, second, random }) => {
    const shift = random() * laneWidth
    const bayShift = random() * bayLength
    const laneAt = (x: number, z: number) => {
      const across = (x + shift + second(x / 90, z / 90) * 5) / laneWidth
      const wall = Math.round(across)
      const bay = (((z + bayShift + wall * 11) % bayLength) + bayLength) % bayLength
      return { fromWall: Math.abs(across - wall) * laneWidth, fromMiddle: (0.5 - Math.abs(across - wall)) * laneWidth, isDoor: bay < doorLength }
    }
    return {
      deepShare: 0.035, shallowShare: 0.05, mountainShare: 0.085, tallestHill: 1.8, terraces: 2, obstacles: 100,
      wetness: (x, z) => Math.max(rough(x / 30, z / 30) - 0.15, (1 - laneAt(x, z).fromMiddle / 3) * (calm(x / 26 + 20, z / 55) > 0.12 ? 0.7 : -1)),
      ruggedness: (x, z) => {
        const { fromWall, isDoor } = laneAt(x, z)
        return (isDoor ? -1 : Math.max(-1, 1 - fromWall / wallThickness) * 1.7) + rough(x / 30 + 70, z / 30) * 0.6
      },
      rise: (x, z) => 0.3 + calm(x / 60, z / 60 + 17) * 0.6,
    }
  },
  enemyNames: { swarmling: 'Rail Rat', footman: 'Pick Dwarf', charger: 'Mine Cart', shooter: 'Lamp Dwarf', crusher: 'Pillar Bearer' },
  rolesByZone: [['swarmling', 'footman'], ['swarmling', 'footman', 'charger'], usualEnemies],
  rhythm: { charger: { notes: 1, finestGrid: 4 }, shooter: { notes: 3, finestGrid: 2 }, crusher: { notes: 1, finestGrid: 4 }, boss: { notes: 2, finestGrid: 4 } },
  miniBossHealth: 460, gemWorth: 1, bossGold: 28,
}
