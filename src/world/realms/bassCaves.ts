import { climbers, type Realm } from './realm'
import { dub } from '../../music/genres/dub/set'

export const bassCaves: Realm = {
  id: 'bassCaves', name: 'The Bass Caves', arenaName: 'The Echo Hall', boss: 'deepBat', bossName: 'The Deep Bat',
  set: dub, smash: 'splittingCrystal', palette: ['#4ad8ff', '#8a6bff', '#2c3a72'],
  quest: {
    kind: 'twist', landmarkCount: 6, landmarkRadius: 5,
    story: 'The only copy of the old songs was hidden down here. Something that hunts by ear has found it.',
    objective: 'Carry the songs through the caves',
  },
  twist: 'contraband',
  terrain: ({ calm, rough, ridge }) => ({
    deepShare: 0.12, shallowShare: 0.1, mountainShare: 0.18, tallestHill: 2.0, terraces: 2, obstacles: 90,
    wetness: (x, z) => rough(x / 34, z / 34),
    ruggedness: (x, z) => ridge(x / 64, z / 64) + rough(x / 30, z / 30 + 50) * 0.5,
    rise: (x, z) => 0.4 + calm(x / 40, z / 40 + 17) * 0.9,
  }),
  enemyNames: { swarmling: 'Cave Cricket', footman: 'Blind Miner', charger: 'Crystal Boar', shooter: 'Drip Spitter', crusher: 'Stalagmite Hulk', drifter: 'Glow Magpie' },
  rolesByZone: [['swarmling', 'footman', 'shooter', 'drifter'], ['swarmling', 'footman', 'shooter', 'charger', 'drifter'], climbers],
  rhythm: { charger: { notes: 2, finestGrid: 2 }, shooter: { notes: 4, finestGrid: 2 }, crusher: { notes: 1, finestGrid: 4 }, drifter: { notes: 2, finestGrid: 2 }, boss: { notes: 4, finestGrid: 2 } },
  miniBossHealth: 2970, gemWorth: 2.4, bossGold: 34,
}
