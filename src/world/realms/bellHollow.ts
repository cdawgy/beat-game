import { usualEnemies, type Realm } from './realm'
import { grime } from '../../music/genres/grime/set'

const pitSpacing = 42
const pitHalfWidth = 13
const bridgeHalfWidth = 5

export const bellHollow: Realm = {
  id: 'bellHollow', name: 'The Bell Hollow', arenaName: 'The Great Belfry', boss: 'ringingColossus', bossName: 'The Ringing Colossus',
  set: grime, smash: 'splinteringWood', palette: ['#ff9a3c', '#5a6b80', '#ffd08a'],
  twist: 'echo',
  quest: {
    kind: 'guideTheWisp',
    story: 'The bells swallowed one small voice and hung it in the quarry. Walk it across before it is rung away.',
    objective: 'Guide the wisp home',
  },
  terrain: ({ calm, rough, ridge, random }) => {
    const shiftX = random() * pitSpacing
    const shiftZ = random() * pitSpacing
    const luck = Array.from({ length: 256 }, () => random())
    return {
      deepShare: 0.06, shallowShare: 0.03, mountainShare: 0.08, tallestHill: 4, terraces: 4, obstacles: 120,
      wetness: (x, z) => {
        const across = (x + shiftX) / pitSpacing
        const down = (z + shiftZ) / pitSpacing
        const column = Math.floor(across)
        const row = Math.floor(down)
        const offsetX = Math.abs(across - column - 0.5) * pitSpacing
        const offsetZ = Math.abs(down - row - 0.5) * pitSpacing
        const isPit = luck[(column * 31 + row * 57) & 255] < 0.65
        const isBridge = ((column + row) % 2 === 0 ? offsetZ : offsetX) < bridgeHalfWidth
        if (!isPit || isBridge) return -1 + rough(x / 20, z / 20) * 0.3
        return 1 - Math.max(offsetX, offsetZ) / pitHalfWidth
      },
      ruggedness: (x, z) => ridge(x / 52 + 20, z / 52) + rough(x / 18, z / 18) * 0.2,
      rise: (x, z) => 0.45 + calm(x / 32, z / 32 + 17) * 1.1,
    }
  },
  enemyNames: { swarmling: 'Clapper Bat', footman: 'Quarry Hand', charger: 'Bell Goat', shooter: 'Toll Keeper', crusher: 'Crane Golem' },
  rolesByZone: [['swarmling', 'charger', 'shooter'], ['swarmling', 'charger', 'shooter', 'crusher', 'footman'], usualEnemies],
  rhythm: { charger: { notes: 2, finestGrid: 2 }, shooter: { notes: 5, finestGrid: 2 }, crusher: { notes: 2, finestGrid: 4 }, boss: { notes: 4, finestGrid: 2 } },
  miniBossHealth: 5700, gemWorth: 3.6, bossGold: 40,
}
