import { climbers, type Realm } from './realm'
import { ska } from '../../music/genres/ska/set'

export const chequeredGate: Realm = {
  id: 'chequeredGate', name: 'The Chequered Gate', arenaName: 'The Toll Hall', boss: 'theCollector', bossName: 'The Collector',
  set: ska, smash: 'topplingLedgers', palette: ['#ffc93c', '#a89ad8', '#b9b2a0'],
  quest: {
    kind: 'twist', landmarkCount: 6, landmarkRadius: 5,
    story: 'Every song he ever took is locked behind this gate. He has counted each one.',
    objective: 'Carry the songs through the gate',
  },
  twist: 'contraband',
  terrain: ({ calm, rough }) => ({
    deepShare: 0.02, shallowShare: 0.03, mountainShare: 0.14, tallestHill: 1.0, terraces: 1, obstacles: 110,
    wetness: (x, z) => rough(x / 44, z / 44),
    ruggedness: (x, z) => rough(x / 30 + 31, z / 30),
    rise: (x, z) => 0.4 + calm(x / 60, z / 60 + 17) * 0.8,
  }),
  enemyNames: { swarmling: 'Ink Blot', footman: 'Customs Clerk', charger: 'Stamp Horse', shooter: 'Quill Thrower', crusher: 'Ledger Golem', drifter: 'Gavel Magpie' },
  rolesByZone: [climbers, climbers, climbers],
  rhythm: { charger: { notes: 3, finestGrid: 2 }, shooter: { notes: 6, finestGrid: 2 }, crusher: { notes: 2, finestGrid: 4 }, drifter: { notes: 3, finestGrid: 2 }, boss: { notes: 6, finestGrid: 2 } },
  miniBossHealth: 10450, gemWorth: 4.6, bossGold: 48,
}
