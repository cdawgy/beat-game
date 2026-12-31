import { usualEnemies, type Realm } from './realm'
import { ebm } from '../../music/genres/ebm/set'

const coilSpacing = 30

export const serpentsGut: Realm = {
  id: 'serpentsGut', name: "The Serpent's Gut", arenaName: 'The Swallowed Shrine', boss: 'swallowedGod', bossName: 'The Swallowed God',
  set: ebm, smash: 'burstingLava', palette: ['#e8d820', '#7a2438', '#c8a060'],
  twist: 'coils',
  quest: {
    kind: 'soundTheWarDrums',
    story: 'Armies have gone down this throat with their drums. Sound the three that still stand, and what rules here will stir.',
    objective: 'Sound the three war drums',
  },
  terrain: ({ calm, rough, second, random }) => {
    const centreX = (random() - 0.5) * 80
    const centreZ = (random() - 0.5) * 80
    const turn = random() * Math.PI * 2
    const coilAt = (x: number, z: number) => {
      const dx = x - centreX + calm(x / 52, z / 52) * 16
      const dz = z - centreZ + second(x / 52 + 20, z / 52) * 16
      return { place: Math.hypot(dx, dz) / coilSpacing, angle: Math.atan2(dx, dz) + turn }
    }
    return {
      deepShare: 0.09, shallowShare: 0.11, mountainShare: 0.15, tallestHill: 2.6, terraces: 3, obstacles: 150,
      wetness: (x, z) => {
        const { place, angle } = coilAt(x, z)
        const fromChannel = Math.abs(place - Math.floor(place) - 0.5) * coilSpacing
        return (Math.sin(angle * 2 + Math.floor(place) * 2.9) > 0.1 ? 1 - fromChannel / 6 : -0.5) + rough(x / 22, z / 22) * 0.4
      },
      ruggedness: (x, z) => {
        const { place, angle } = coilAt(x, z)
        const line = Math.round(place)
        const fromWall = Math.abs(place - line) * coilSpacing
        const isOpening = Math.sin(angle * 3 + line * 2.3) > 0.72
        const rib = fromWall < 8 && Math.abs(Math.sin(angle * line * 3.5)) < 0.2 ? 0.8 : 0
        return (isOpening ? -1 : Math.max(-1, 1.3 - fromWall / 3.2, rib)) + rough(x / 24 + 70, z / 24) * 0.45
      },
      rise: (x, z) => 0.35 + calm(x / 26, z / 26 + 17) * 0.9,
    }
  },
  enemyNames: { swarmling: 'Gut Worm', footman: 'Half-Eaten Knight', charger: 'Rib Hound', shooter: 'Bile Toad', crusher: 'Bone Eater' },
  rolesByZone: [['swarmling', 'footman', 'crusher', 'shooter'], usualEnemies, usualEnemies],
  rhythm: { charger: { notes: 3, finestGrid: 2 }, shooter: { notes: 5, finestGrid: 2 }, crusher: { notes: 2, finestGrid: 4 }, boss: { notes: 4, finestGrid: 2 } },
  miniBossHealth: 5700, gemWorth: 3.6, bossGold: 40,
}
