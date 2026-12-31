import { usualEnemies, type Realm } from './realm'
import { hardstyle } from '../../music/genres/hardstyle/set'

const plateSize = 30

export const serpentsBrow: Realm = {
  id: 'serpentsBrow', name: "The Serpent's Brow", arenaName: 'The Crown of the World', boss: 'worldSerpent', bossName: 'The World Serpent',
  set: hardstyle, smash: 'breakingIce', palette: ['#2fe0a0', '#ffd040', '#d8fff0'],
  twist: 'coils',
  quest: {
    kind: 'twist', landmarkCount: 3, landmarkRadius: 9,
    story: 'Three great scales crown the head. Hold each one while its coil drags at you, and the serpent will rise to look.',
    objective: 'Wake the three coils',
  },
  terrain: ({ calm, rough, random }) => {
    const shiftAcross = random() * plateSize
    const shiftDown = random() * plateSize
    const luck = Array.from({ length: 256 }, () => random())
    const luckOf = (column: number, row: number, purpose: number) => luck[(column * 41 + row * 53 + purpose * 89) & 255]
    const plateAt = (x: number, z: number) => {
      const across = ((x + z) * Math.SQRT1_2 + shiftAcross) / plateSize
      const down = ((x - z) * Math.SQRT1_2 + shiftDown) / plateSize
      const column = Math.floor(across)
      const row = Math.floor(down)
      const acrossShare = across - column
      const downShare = down - row
      const corner = Math.hypot(Math.min(acrossShare, 1 - acrossShare), Math.min(downShare, 1 - downShare)) * plateSize
      return { column, row, acrossShare, downShare, corner, sideLine: Math.round(across), fromSide: Math.abs(across - Math.round(across)) * plateSize }
    }
    return {
      deepShare: 0.1, shallowShare: 0.07, mountainShare: 0.1, tallestHill: 5, terraces: 4, obstacles: 130,
      wetness: (x, z) => {
        const { sideLine, row, fromSide } = plateAt(x, z)
        return (luckOf(sideLine, row, 1) < 0.45 ? 1 - fromSide / 5 : -0.5) + rough(x / 26, z / 26) * 0.3
      },
      ruggedness: (x, z) => {
        const { column, row, corner } = plateAt(x, z)
        return Math.max(-1, 1.2 - corner / 6) + (luckOf(column, row, 2) < 0.08 ? 0.7 : 0) + rough(x / 28 + 70, z / 28) * 0.6
      },
      rise: (x, z) => {
        const { column, row, acrossShare, downShare } = plateAt(x, z)
        return 0.15 + luckOf(column, row, 3) * 0.35 + (acrossShare + downShare) * 0.3 + calm(x / 60, z / 60 + 17) * 0.3
      },
    }
  },
  enemyNames: { swarmling: 'Jade Hatchling', footman: 'Scale Guard', charger: 'Horned Viper', shooter: 'Cobra Priest', crusher: 'Temple Colossus' },
  rolesByZone: [usualEnemies, usualEnemies, usualEnemies],
  rhythm: { charger: { notes: 3, finestGrid: 2 }, shooter: { notes: 6, finestGrid: 2 }, crusher: { notes: 2, finestGrid: 4 }, boss: { notes: 5, finestGrid: 2 } },
  miniBossHealth: 10000, gemWorth: 4.6, bossGold: 52,
}
