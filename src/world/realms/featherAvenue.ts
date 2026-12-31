import { usualEnemies, type Realm } from './realm'
import { samba } from '../../music/genres/samba/set'

export const featherAvenue: Realm = {
  id: 'featherAvenue', name: 'The Feather Avenue', arenaName: 'The End of the Parade', boss: 'silentFloat', bossName: 'The Silent Float',
  set: samba, smash: 'burstingFeatherDrum', palette: ['#4affc4', '#ffd84a', '#28406a'],
  quest: {
    kind: 'twist', landmarkCount: 3, landmarkRadius: 9,
    story: 'The great parade stopped in the middle of a step. One float still rolls, without a sound.',
    objective: 'Wake the parade and ring the silent stones',
  },
  twist: 'ringDance',
  terrain: ({ calm, rough }) => ({
    deepShare: 0.02, shallowShare: 0.03, mountainShare: 0.1, tallestHill: 1.0, terraces: 1, obstacles: 70,
    wetness: (x, z) => rough(x / 48, z / 48),
    ruggedness: (x, z) => rough(x / 48 + 31, z / 48),
    rise: (x, z) => 0.5 + calm(x / 64, z / 64 + 17) * 0.9,
  }),
  enemyNames: { swarmling: 'Dust Plume', footman: 'Grey Drummer', charger: 'Broken Float Wheel', shooter: 'Quill Dancer', crusher: 'Plaster Giant' },
  rolesByZone: [['swarmling', 'footman', 'shooter'], ['swarmling', 'footman', 'shooter', 'charger'], usualEnemies],
  rhythm: { charger: { notes: 2, finestGrid: 2 }, shooter: { notes: 4, finestGrid: 2 }, crusher: { notes: 1, finestGrid: 4 }, boss: { notes: 5, finestGrid: 2 } },
  miniBossHealth: 2970, gemWorth: 2.4, bossGold: 34,
}
