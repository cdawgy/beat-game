import { climbers, type Realm } from './realm'
import { trance } from '../../music/genres/trance/set'

export const cloudHarbour: Realm = {
  id: 'cloudHarbour', name: 'The Cloud Harbour', arenaName: 'The Last Dock', boss: 'paleWidow', bossName: 'The Pale Widow',
  set: trance, smash: 'splinteringWood', palette: ['#bcd4f4', '#6f8fd0', '#ffd9a0'],
  quest: {
    kind: 'climbTheStair',
    story: 'Ships still wait here for the souls the Seraph turned away. One of them has waited too long.',
    objective: 'Climb to the summit',
  },
  terrain: ({ calm, rough }) => ({
    deepShare: 0, shallowShare: 0, mountainShare: 0, tallestHill: 2.4, terraces: 2, obstacles: 150,
    wetness: () => 0,
    ruggedness: () => 0,
    rise: (x, z) => 0.4 + calm(x / 52, z / 52 + 17) * 0.9 + rough(x / 40, z / 40) * 0.1,
  }),
  enemyNames: { swarmling: 'Lantern Fish', footman: 'Drowned Deckhand', charger: 'Swordfish', shooter: 'Harpooner', crusher: 'Anchor Hulk', drifter: 'Paper Kite' },
  rolesByZone: [['swarmling', 'footman', 'charger'], ['swarmling', 'footman', 'charger', 'shooter', 'drifter'], climbers],
  rhythm: { charger: { notes: 2, finestGrid: 4 }, shooter: { notes: 4, finestGrid: 2 }, crusher: { notes: 1, finestGrid: 4 }, drifter: { notes: 2, finestGrid: 2 }, boss: { notes: 3, finestGrid: 4 } },
  miniBossHealth: 1450, gemWorth: 1.6, bossGold: 30,
}
