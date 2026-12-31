import { usualEnemies, type Realm } from './realm'
import { midtempo } from '../../music/genres/midtempo/set'

const craterSpacing = 40

export const crateredMarch: Realm = {
  id: 'crateredMarch', name: 'The Cratered March', arenaName: 'The Broken Siege Line', boss: 'siegeBeast', bossName: 'The Siege Beast',
  set: midtempo, smash: 'splinteringWood', palette: ['#ffc53a', '#a8692c', '#ffe7a8'],
  twist: 'fallingStars',
  quest: {
    kind: 'twist', landmarkCount: 3, landmarkRadius: 5,
    story: "The king's army marched out to fight the sky and never came back. Three false thrones hold the road, and only a star can break their shells.",
    objective: 'Bring down the thrones',
  },
  terrain: ({ calm, rough, second, random }) => {
    const shiftX = random() * craterSpacing
    const shiftZ = random() * craterSpacing
    const luck = Array.from({ length: 256 }, () => random())
    const luckOf = (column: number, row: number, purpose: number) => luck[(column * 29 + row * 61 + purpose * 97) & 255]
    const craterAt = (x: number, z: number) => {
      const homeColumn = Math.floor((x + shiftX) / craterSpacing)
      const homeRow = Math.floor((z + shiftZ) / craterSpacing)
      let nearest = { fromRim: Infinity, depth: 0, size: 1 }
      for (let column = homeColumn - 1; column <= homeColumn + 1; column++)
        for (let row = homeRow - 1; row <= homeRow + 1; row++) {
          const centreX = (column + 0.2 + luckOf(column, row, 1) * 0.6) * craterSpacing - shiftX
          const centreZ = (row + 0.2 + luckOf(column, row, 2) * 0.6) * craterSpacing - shiftZ
          const size = 7 + luckOf(column, row, 3) * 10
          const distance = Math.hypot(x - centreX, z - centreZ)
          if (Math.abs(distance - size) < Math.abs(nearest.fromRim)) nearest = { fromRim: distance - size, depth: distance / size, size }
        }
      return nearest
    }
    return {
      deepShare: 0.06, shallowShare: 0.08, mountainShare: 0.13, tallestHill: 3.4, terraces: 2, obstacles: 130,
      wetness: (x, z) => {
        const { depth, size } = craterAt(x, z)
        return (size > 11 ? 1 - depth * 2.2 : -1) + rough(x / 20, z / 20) * 0.35
      },
      ruggedness: (x, z) => 1 - Math.abs(craterAt(x, z).fromRim) / 3 + second(x / 13, z / 13) * 1.6,
      rise: (x, z) => {
        const { fromRim, depth } = craterAt(x, z)
        return 0.35 + Math.max(0, 1 - Math.abs(fromRim) / 7) * 0.85 - Math.max(0, 1 - depth) * 0.45 + calm(x / 60, z / 60 + 17) * 0.35
      },
    }
  },
  enemyNames: { swarmling: 'Cinder Hare', footman: 'Lost Conscript', charger: 'War Pig', shooter: 'Crossbowman', crusher: 'Ram Bearer' },
  rolesByZone: [['swarmling', 'footman', 'charger'], ['swarmling', 'footman', 'charger', 'shooter'], usualEnemies],
  rhythm: { charger: { notes: 2, finestGrid: 2 }, shooter: { notes: 3, finestGrid: 2 }, crusher: { notes: 1, finestGrid: 4 }, boss: { notes: 2, finestGrid: 4 } },
  miniBossHealth: 460, gemWorth: 1, bossGold: 28,
}
