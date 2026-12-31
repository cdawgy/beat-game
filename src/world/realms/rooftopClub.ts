import { usualEnemies, type Realm } from './realm'
import { bigBandSwing } from '../../music/genres/bigBandSwing/set'
import { houseBlocks } from './houseBlocks'

export const rooftopClub: Realm = {
  id: 'rooftopClub', name: 'The Rooftop Club', arenaName: "The Cat's Roof", boss: 'smokeCat', bossName: 'The Smoke Cat',
  set: bigBandSwing, smash: 'poppingNeon', palette: ['#7ab8ff', '#ffdf8a', '#445088'],
  quest: {
    kind: 'twist',
    story: 'Up on the roofs you could see the sun first. It has not shown itself in years.',
    objective: 'Win applause in the spotlight',
  },
  twist: 'spotlight',
  terrain: ({ calm, rough, random }) => ({
    deepShare: 0.08, shallowShare: 0.02, mountainShare: 0.16, tallestHill: 3.6, terraces: 4, obstacles: 80,
    wetness: (x, z) => rough(x / 36, z / 36),
    ruggedness: houseBlocks(28, rough, random),
    rise: (x, z) => 0.45 + calm(x / 40, z / 40 + 17),
  }),
  enemyNames: { swarmling: 'Neon Gnat', footman: 'Doorman', charger: 'Alley Cat', shooter: 'Neon Slinger', crusher: 'Water Tank' },
  rolesByZone: [['swarmling', 'footman', 'charger', 'shooter'], usualEnemies, usualEnemies],
  rhythm: { charger: { notes: 3, finestGrid: 2 }, shooter: { notes: 5, finestGrid: 2 }, crusher: { notes: 2, finestGrid: 4 }, boss: { notes: 5, finestGrid: 2 } },
  miniBossHealth: 5940, gemWorth: 3.6, bossGold: 38,
}
