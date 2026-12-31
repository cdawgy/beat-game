import { usualEnemies, type Realm } from './realm'
import { hiNrg } from '../../music/genres/hiNrg/set'

const mouldSpacing = 36
const rowSpacing = mouldSpacing * Math.sqrt(0.75)

export const starWorks: Realm = {
  id: 'starWorks', name: 'The Star Works', arenaName: 'The Great Anvil', boss: 'starSmith', bossName: 'The Star Smith',
  set: hiNrg, smash: 'breakingIce', palette: ['#38a8ff', '#d8824a', '#d8f4ff'],
  twist: 'fallingStars',
  quest: {
    kind: 'twist', landmarkCount: 3, landmarkRadius: 5,
    story: 'Here the fallen stars are melted down and cast into crowns. Three false thrones cool on the foundry floor. Call the sky down on them.',
    objective: 'Bring down the thrones',
  },
  terrain: ({ calm, rough, random }) => {
    const shiftX = random() * mouldSpacing
    const shiftZ = random() * rowSpacing
    const luck = Array.from({ length: 256 }, () => random())
    const luckOf = (key: number, purpose: number) => luck[(key + purpose * 101) & 255]
    const mouldAt = (x: number, z: number) => {
      const homeRow = Math.round((z + shiftZ) / rowSpacing)
      let first = { distance: Infinity, key: 0 }
      let second = { distance: Infinity, key: 0 }
      for (let row = homeRow - 1; row <= homeRow + 1; row++) {
        const offset = (row & 1) / 2
        const homeColumn = Math.round((x + shiftX) / mouldSpacing - offset)
        for (let column = homeColumn - 1; column <= homeColumn + 1; column++) {
          const distance = Math.hypot(x + shiftX - (column + offset) * mouldSpacing, z + shiftZ - row * rowSpacing)
          const found = { distance, key: column * 37 + row * 71 }
          if (distance < first.distance) [first, second] = [found, first]
          else if (distance < second.distance) second = found
        }
      }
      return { fromCentre: first.distance, fromEdge: (second.distance - first.distance) / 2, mould: first.key, edge: first.key + second.key }
    }
    return {
      deepShare: 0.12, shallowShare: 0.06, mountainShare: 0.12, tallestHill: 3, terraces: 3, obstacles: 140,
      wetness: (x, z) => {
        const { fromCentre, fromEdge, mould, edge } = mouldAt(x, z)
        const pit = luckOf(mould, 1) < 0.35 ? 1 - fromCentre / 9 : -1
        const channel = luckOf(edge, 2) < 0.34 ? 1 - fromEdge / 3 : -1
        return Math.max(pit, channel) + rough(x / 30, z / 30) * 0.2
      },
      ruggedness: (x, z) => {
        const { fromEdge, edge } = mouldAt(x, z)
        return (luckOf(edge, 3) < 0.42 ? 1 - fromEdge / 2.6 : -0.6) + rough(x / 22 + 40, z / 22) * 0.8
      },
      rise: (x, z) => 0.25 + Math.max(0, 1 - mouldAt(x, z).fromEdge / 7) * 0.5 + calm(x / 48, z / 48 + 17) * 0.55,
    }
  },
  enemyNames: { swarmling: 'Spark Bug', footman: 'Foundry Hand', charger: 'Ore Cart', shooter: 'Rivet Gunner', crusher: 'Crucible' },
  rolesByZone: [['swarmling', 'footman', 'crusher'], ['swarmling', 'footman', 'crusher', 'shooter'], usualEnemies],
  rhythm: { charger: { notes: 2, finestGrid: 2 }, shooter: { notes: 4, finestGrid: 2 }, crusher: { notes: 1, finestGrid: 4 }, boss: { notes: 3, finestGrid: 4 } },
  miniBossHealth: 2850, gemWorth: 2.4, bossGold: 36,
}
