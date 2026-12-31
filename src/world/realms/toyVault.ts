import { usualEnemies, type Realm } from './realm'
import { chiptune } from '../../music/genres/chiptune/set'

const blockSize = 13
const roomSize = 39

export const toyVault: Realm = {
  id: 'toyVault', name: 'The Toy Vault', arenaName: 'The Top Shelf', boss: 'blockDragon', bossName: 'The Block Dragon',
  set: chiptune, smash: 'breakingIce', palette: ['#3a7cff', '#ffd83a', '#3ad870'],
  quest: {
    kind: 'twist', landmarkCount: 3, landmarkRadius: 10,
    story: 'The dwarves tried out every new tune down here first, on toys. The toys still think they are the real world.',
    objective: 'Rewrite the bar',
  },
  twist: 'runes',
  terrain: ({ calm, rough, random }) => {
    const shiftX = random() * roomSize
    const shiftZ = random() * roomSize
    const luck = Array.from({ length: 256 }, () => random())
    const blockAt = (x: number, z: number, size: number, purpose: number) => {
      const column = Math.floor((x + shiftX) / size)
      const row = Math.floor((z + shiftZ) / size)
      return luck[(column * 41 + row * 73 + purpose * 101) & 255]
    }
    const isStacked = (x: number, z: number) => blockAt(x, z, blockSize, 1) < 0.16 && blockAt(x, z, blockSize / 2, 2) < 0.7
    const isPit = (x: number, z: number) => blockAt(x, z, blockSize, 3) < 0.11 && blockAt(x, z, blockSize / 2, 4) < 0.75
    return {
      deepShare: 0.075, shallowShare: 0.03, mountainShare: 0.095, tallestHill: 3, terraces: 5, obstacles: 100,
      wetness: (x, z) => (isPit(x, z) ? 1 : -1) + rough(x / 40, z / 40) * 0.25,
      ruggedness: (x, z) => (isStacked(x, z) ? 1 : -1) + rough(x / 40 + 70, z / 40) * 0.25,
      rise: (x, z) => 0.15 + blockAt(x, z, roomSize / 2, 5) * 0.55 + calm(x / 80, z / 80 + 17) * 0.2,
    }
  },
  enemyNames: { swarmling: 'Pixel Bug', footman: 'Tin Soldier', charger: 'Racing Block', shooter: 'Pop Gunner', crusher: 'Stack Golem' },
  rolesByZone: [['swarmling', 'footman', 'charger'], ['swarmling', 'footman', 'charger', 'shooter'], usualEnemies],
  rhythm: { charger: { notes: 2, finestGrid: 2 }, shooter: { notes: 4, finestGrid: 2 }, crusher: { notes: 1, finestGrid: 4 }, boss: { notes: 3, finestGrid: 4 } },
  miniBossHealth: 2850, gemWorth: 2.4, bossGold: 36,
}
