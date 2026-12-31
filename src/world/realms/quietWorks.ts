import { usualEnemies, type Realm } from './realm'
import { minimal } from '../../music/genres/minimal/set'

const tankSpacing = 38
const rowHeight = 33
const pipeSpacing = 58

export const quietWorks: Realm = {
  id: 'quietWorks', name: 'The Quiet Works', arenaName: 'The Regulating Room', boss: 'regulator', bossName: 'The Regulator',
  set: minimal, smash: 'breakingIce', palette: ['#8fe8c4', '#e8e0c8', '#5ab4a0'],
  quest: {
    kind: 'lightTheBeacons',
    story: 'The small works that count the tides have gone dim, and nothing below them knows what time it is. Light the three great lamps.',
    objective: 'Light the three beacons',
  },
  twist: 'runes',
  terrain: ({ calm, rough, second, random }) => {
    const shiftX = random() * tankSpacing
    const shiftZ = random() * rowHeight * 2
    const slant = random() * pipeSpacing
    const luck = Array.from({ length: 256 }, () => random())
    const tankAt = (x: number, z: number) => {
      const row = Math.floor((z + shiftZ) / rowHeight)
      const across = x + shiftX + (((row % 2) + 2) % 2) * (tankSpacing / 2)
      const column = Math.floor(across / tankSpacing)
      const fromMiddle = Math.hypot(across - (column + 0.5) * tankSpacing, z + shiftZ - (row + 0.5) * rowHeight)
      return { kind: luck[(column * 37 + row * 61) & 255], fromMiddle }
    }
    const fromPipe = (along: number) => Math.abs((((along % pipeSpacing) + pipeSpacing) % pipeSpacing) - pipeSpacing / 2)
    return {
      deepShare: 0.07, shallowShare: 0.07, mountainShare: 0.09, tallestHill: 1.4, terraces: 2, obstacles: 105,
      wetness: (x, z) => {
        const { kind, fromMiddle } = tankAt(x, z)
        const basin = kind < 0.42 ? (10 - fromMiddle) / 7 : -1
        const gutter = fromPipe(x + z + slant) < 2.4 && second(x / 30, z / 30) > -0.05 ? 0.55 : -1
        return Math.max(basin, gutter) + rough(x / 28, z / 28) * 0.22
      },
      ruggedness: (x, z) => {
        const { kind, fromMiddle } = tankAt(x, z)
        const boiler = kind > 0.6 ? (7.5 - fromMiddle) / 4 : -1
        const pipe = fromPipe(x - z + slant * 2) < 1.6 && calm(x / 34 + 30, z / 34) > 0.08 ? 1.1 : -1
        return Math.max(boiler, pipe) + rough(x / 28 + 70, z / 28) * 0.22
      },
      rise: (x, z) => 0.3 + calm(x / 52, z / 52 + 17) * 0.45,
    }
  },
  enemyNames: { swarmling: 'Ball Bearing', footman: 'Lab Dwarf', charger: 'Piston Hound', shooter: 'Needle Arm', crusher: 'Counterweight' },
  rolesByZone: [['swarmling', 'footman', 'shooter'], ['swarmling', 'footman', 'shooter', 'crusher'], usualEnemies],
  rhythm: { charger: { notes: 2, finestGrid: 4 }, shooter: { notes: 4, finestGrid: 2 }, crusher: { notes: 1, finestGrid: 4 }, boss: { notes: 3, finestGrid: 4 } },
  miniBossHealth: 1550, gemWorth: 1.6, bossGold: 32,
}
