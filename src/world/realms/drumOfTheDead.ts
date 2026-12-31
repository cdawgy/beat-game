import { usualEnemies, type Realm } from './realm'
import { taiko } from '../../music/genres/taiko/set'

const wallSpacing = 46
const wallHalfWidth = 3
const gateSpacing = 34
const gateHalfWidth = 7

export const drumOfTheDead: Realm = {
  id: 'drumOfTheDead', name: "The Watchers' Wall", arenaName: 'The Last Gatehouse', boss: 'lastWatchman', bossName: 'The Last Watchman',
  set: taiko, smash: 'burstingLava', palette: ['#ff7a2a', '#c8a080', '#ffb04a'],
  quest: {
    kind: 'soundTheWarDrums',
    story: 'The signal fires are cold and the watch froze at its post. Their great drums still remember how to call.',
    objective: 'Sound the war drums',
  },
  twist: 'carriedLight',
  terrain: ({ calm, rough, second, random }) => {
    const shiftZ = random() * wallSpacing
    const shiftX = random() * gateSpacing
    const wallAt = (x: number, z: number) => {
      const down = (z + shiftZ + second(x / 70, z / 70) * 9) / wallSpacing
      const fromWall = Math.abs(down - Math.round(down)) * wallSpacing
      const along = (x + shiftX + Math.round(down) * 13) / gateSpacing
      const fromGate = Math.abs(along - Math.round(along)) * gateSpacing
      return fromGate < gateHalfWidth ? -1 : 1 - fromWall / wallHalfWidth
    }
    return {
      deepShare: 0.012, shallowShare: 0.05, mountainShare: 0.12, tallestHill: 2.8, terraces: 3, obstacles: 150,
      wetness: (x, z) => rough(x / 32 + 9, z / 32),
      ruggedness: (x, z) => Math.max(-1, wallAt(x, z)) + rough(x / 20 + 40, z / 20) * 0.45,
      rise: (x, z) => 0.3 + calm(x / 38, z / 38 + 17) * 0.8,
    }
  },
  enemyNames: { swarmling: 'Ember Crow', footman: 'Frozen Guard', charger: 'Siege Wolf', shooter: 'Signal Archer', crusher: 'Gate Breaker' },
  rolesByZone: [['footman', 'shooter', 'swarmling'], ['footman', 'shooter', 'swarmling', 'charger'], usualEnemies],
  rhythm: { charger: { notes: 3, finestGrid: 2 }, shooter: { notes: 5, finestGrid: 2 }, crusher: { notes: 2, finestGrid: 4 }, boss: { notes: 4, finestGrid: 2 } },
  miniBossHealth: 5700, gemWorth: 3.6, bossGold: 40,
}
