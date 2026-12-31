import { usualEnemies, type Realm } from './realm'
import { gabber } from '../../music/genres/gabber/set'

const ringWalls = [46, 92, 132]
const moats = [68, 112]

export const craterThrone: Realm = {
  id: 'craterThrone', name: 'The Crater Throne', arenaName: 'The Throne of Glass', boss: 'starKing', bossName: 'The Star King',
  set: gabber, smash: 'burstingLava', palette: ['#fff0b0', '#ffc83c', '#f8f8ff'],
  twist: 'fallingStars',
  quest: {
    kind: 'twist', landmarkCount: 3, landmarkRadius: 5,
    story: 'The first star left a hole you could lose a city in. The king sits at the bottom of it, behind three thrones that are not his. Break them.',
    objective: 'Bring down the thrones',
  },
  terrain: ({ calm, rough, second, random }) => {
    const spin = Array.from({ length: ringWalls.length + moats.length }, () => random() * Math.PI * 2)
    const distanceOut = (x: number, z: number) => Math.hypot(x, z) + second(x / 48, z / 48) * 8
    const arcAt = (x: number, z: number, radii: number[], turn: number, halfWidth: number, openFrom: number) =>
      radii.reduce((most, radius, index) => {
        const isOpen = Math.sin(Math.atan2(x, z) * (index + 3) + spin[turn + index]) > openFrom
        return Math.max(most, isOpen ? -1 : 1 - Math.abs(distanceOut(x, z) - radius) / halfWidth)
      }, -1)
    return {
      deepShare: 0.09, shallowShare: 0.05, mountainShare: 0.14, tallestHill: 5, terraces: 5, obstacles: 120,
      wetness: (x, z) => arcAt(x, z, moats, ringWalls.length, 4.5, 0.35) + rough(x / 24, z / 24) * 0.2,
      ruggedness: (x, z) => arcAt(x, z, ringWalls, 0, 4, 0.45) + rough(x / 19 + 80, z / 19) * 0.5,
      rise: (x, z) => distanceOut(x, z) / 130 + calm(x / 40, z / 40 + 17) * 0.2,
    }
  },
  enemyNames: { swarmling: 'Star Mite', footman: 'Crown Guard', charger: 'Comet Rider', shooter: 'Court Astrologer', crusher: 'Executioner' },
  rolesByZone: [usualEnemies, usualEnemies, usualEnemies],
  rhythm: { charger: { notes: 3, finestGrid: 2 }, shooter: { notes: 6, finestGrid: 2 }, crusher: { notes: 2, finestGrid: 4 }, boss: { notes: 5, finestGrid: 2 } },
  miniBossHealth: 10000, gemWorth: 4.6, bossGold: 52,
}
