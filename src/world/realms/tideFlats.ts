import type { Realm } from './realm'
import { tripHop } from '../../music/genres/tripHop/set'

const barSpacing = 46

export const tideFlats: Realm = {
  id: 'tideFlats', name: 'The Tide Flats', arenaName: "The Hermit King's Strand", boss: 'hermitKing', twist: 'tide',
  bossName: 'The Hermit King',
  set: tripHop, smash: 'splinteringWood', palette: ['#ffc2a0', '#9fb0c8', '#ffe6d0'],
  quest: {
    kind: 'twist', landmarkCount: 3, landmarkRadius: 9,
    story: 'The sea has drawn back further than anyone remembers. Three bells lie out on the sand, and they once told the tide when to turn.',
    objective: 'Ring the drowned bells',
  },
  terrain: ({ calm, rough, second, random }) => {
    const lie = (random() - 0.5) * 1.2
    const shift = random() * barSpacing
    const across = (x: number, z: number) => (z * Math.cos(lie) - x * Math.sin(lie) + shift + second(x / 70, z / 70) * 20) / barSpacing
    const sandbar = (x: number, z: number) => Math.sin(across(x, z) * Math.PI * 2)
    return {
      deepShare: 0.04, shallowShare: 0.05, mountainShare: 0.06, tallestHill: 3.6, terraces: 3, obstacles: 160,
      wetness: (x, z) => -sandbar(x, z) * 0.6 + rough(x / 30, z / 30) * 0.9,
      ruggedness: (x, z) => rough(x / 26 + 31, z / 26) + second(x / 80, z / 80 + 4) * 0.5,
      rise: (x, z) => 0.5 + sandbar(x, z) * 0.36 + calm(x / 52, z / 52 + 17) * 0.45,
    }
  },
  enemyNames: { swarmling: 'Sand Flea', footman: 'Mudwalker', charger: 'Skate', shooter: 'Spitting Clam', crusher: 'Driftwood Hulk' },
  rolesByZone: [['swarmling', 'footman'], ['swarmling', 'footman', 'shooter'], ['swarmling', 'footman', 'shooter', 'charger', 'crusher']],
  rhythm: { charger: { notes: 1, finestGrid: 4 }, shooter: { notes: 3, finestGrid: 2 }, crusher: { notes: 1, finestGrid: 4 }, boss: { notes: 2, finestGrid: 4 } },
  miniBossHealth: 460, gemWorth: 1, bossGold: 28,
}
