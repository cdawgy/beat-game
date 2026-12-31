import { usualEnemies, type Realm } from './realm'
import { moombahton } from '../../music/genres/moombahton/set'

const duneSpacing = 32

export const scaleDunes: Realm = {
  id: 'scaleDunes', name: 'The Dunes of Scale', arenaName: "The Caravan's Rest", boss: 'caravan', bossName: 'The Caravan',
  set: moombahton, smash: 'breakingPottery', palette: ['#f2a92a', '#22c4b8', '#fff0c0'],
  twist: 'coils',
  quest: {
    kind: 'twist', landmarkCount: 3, landmarkRadius: 9,
    story: 'Three great scales lie under the dunes, and each one slides its own way. Stand on them until the serpent feels you.',
    objective: 'Wake the three coils',
  },
  terrain: ({ calm, rough, second }) => {
    const across = (x: number, z: number) => z + Math.sin(x / 34) * 9 + second(x / 60, z / 60) * 10
    return {
      deepShare: 0.035, shallowShare: 0.05, mountainShare: 0.09, tallestHill: 4.8, terraces: 5, obstacles: 130,
      wetness: (x, z) => rough(x / 38, z / 38),
      ruggedness: (x, z) => Math.cos((across(x, z) / duneSpacing) * Math.PI * 2) + rough(x / 21 + 8, z / 40) * 1.7,
      rise: (x, z) => {
        const along = across(x, z) / duneSpacing + 0.5
        const share = along - Math.floor(along)
        return (share < 0.75 ? share / 0.75 : (1 - share) / 0.25) * (0.85 + calm(x / 46, z / 46 + 17) * 0.6)
      },
    }
  },
  enemyNames: { swarmling: 'Sand Skink', footman: 'Dune Nomad', charger: 'Sand Jackal', shooter: 'Scorpion', crusher: 'Camel Giant' },
  rolesByZone: [['swarmling', 'footman'], ['swarmling', 'footman', 'shooter'], usualEnemies],
  rhythm: { charger: { notes: 1, finestGrid: 4 }, shooter: { notes: 3, finestGrid: 2 }, crusher: { notes: 1, finestGrid: 4 }, boss: { notes: 2, finestGrid: 4 } },
  miniBossHealth: 460, gemWorth: 1, bossGold: 28,
}
