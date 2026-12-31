import { usualEnemies, type Realm } from './realm'
import { glitchHop } from '../../music/genres/glitchHop/set'

const pondSpacing = 38
const ringSpacing = 46

export const whisperMoor: Realm = {
  id: 'whisperMoor', name: 'The Whispering Moor', arenaName: 'The Choir Stones', boss: 'stoneChorus', bossName: 'The Stone Chorus',
  set: glitchHop, smash: 'breakingPottery', palette: ['#b79cff', '#6f4f9a', '#dfe4f2'],
  twist: 'echo',
  quest: {
    kind: 'twist', landmarkCount: 3, landmarkRadius: 10,
    story: 'Nothing said on the moor is lost. It walks behind you, and the paired stones only listen to two voices at once.',
    objective: 'Stand in two places',
  },
  terrain: ({ rough, calm, random }) => {
    const luck = Array.from({ length: 256 }, () => random())
    const around = (x: number, z: number, spacing: number, purpose: number) => {
      const column = Math.floor(x / spacing)
      const row = Math.floor(z / spacing)
      const luckOf = (which: number) => luck[(column * 31 + row * 57 + (purpose + which) * 113) & 255]
      const offsetX = x - (column + 0.35 + luckOf(0) * 0.3) * spacing
      const offsetZ = z - (row + 0.35 + luckOf(1) * 0.3) * spacing
      return { distance: Math.hypot(offsetX, offsetZ), angle: Math.atan2(offsetX, offsetZ), size: luckOf(2), turn: luckOf(3) * Math.PI * 2 }
    }
    return {
      deepShare: 0.07, shallowShare: 0.09, mountainShare: 0.07, tallestHill: 2.6, terraces: 2, obstacles: 135,
      wetness: (x, z) => {
        const { distance, size } = around(x, z, pondSpacing, 1)
        return (size < 0.65 ? 1 - distance / (7 + size * 9) : -1) + rough(x / 20, z / 20) * 0.12
      },
      ruggedness: (x, z) => {
        const { distance, angle, size, turn } = around(x + ringSpacing / 2, z + ringSpacing / 2, ringSpacing, 9)
        const isOpening = Math.sin(angle * 3 + turn) > 0.2
        return (isOpening ? -1 : 1 - Math.abs(distance - 9 - size * 4) / 3) + rough(x / 18 + 50, z / 18) * 0.3
      },
      rise: (x, z) => 0.35 + calm(x / 38, z / 38 + 17) * 1.1,
    }
  },
  enemyNames: { swarmling: 'Heather Imp', footman: 'Peat Walker', charger: 'Moor Hound', shooter: 'Reed Piper', crusher: 'Bog Giant' },
  rolesByZone: [['swarmling', 'footman'], ['swarmling', 'footman', 'charger'], usualEnemies],
  rhythm: { charger: { notes: 1, finestGrid: 4 }, shooter: { notes: 3, finestGrid: 2 }, crusher: { notes: 1, finestGrid: 4 }, boss: { notes: 3, finestGrid: 4 } },
  miniBossHealth: 460, gemWorth: 1, bossGold: 28,
}
