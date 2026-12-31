import { usualEnemies, type Realm } from './realm'
import { symphonic } from '../../music/genres/symphonic/set'

const ringSpacing = 36
const rimHalfWidth = 2.8
const passesPerRing = 6
const passShare = 0.2

export const sunsGrave: Realm = {
  id: 'sunsGrave', name: "The Sun's Grave", arenaName: 'The Heart of the Crater', boss: 'theNight', bossName: 'The Night',
  set: symphonic, smash: 'breakingIce', palette: ['#ffc83a', '#8a7ac8', '#ffe9a0'],
  quest: {
    kind: 'twist', landmarkCount: 3, landmarkRadius: 10,
    story: 'The sun lies here, black and cracked, with gold still inside. What the Dragon and the Seraph shut away is standing over it.',
    objective: 'Bring back the light',
  },
  twist: 'carriedLight',
  terrain: ({ calm, rough, second, random }) => {
    const turn = random() * Math.PI * 2
    const ringAt = (x: number, z: number) => {
      const out = (Math.hypot(x, z) + second(x / 50, z / 50) * 8) / ringSpacing
      const ring = Math.round(out)
      const around = ((Math.atan2(x, z) + turn + ring * 1.9) / (Math.PI * 2)) * passesPerRing
      const isPass = around - Math.floor(around) < passShare
      return { wall: isPass ? -1 : 1 - (Math.abs(out - ring) * ringSpacing) / rimHalfWidth, shelf: out - Math.floor(out) }
    }
    return {
      deepShare: 0.015, shallowShare: 0.04, mountainShare: 0.11, tallestHill: 3.6, terraces: 4, obstacles: 130,
      wetness: (x, z) => rough(x / 28, z / 28 + 21),
      ruggedness: (x, z) => Math.max(-1, ringAt(x, z).wall) + rough(x / 19 + 12, z / 19) * 0.45,
      rise: (x, z) => 0.15 + Math.min(1, Math.hypot(x, z) / 150) * 0.65 + ringAt(x, z).shelf * 0.2 + calm(x / 40, z / 40) * 0.2,
    }
  },
  enemyNames: { swarmling: 'Dead Spark', footman: 'Night Pilgrim', charger: 'Eclipse Lion', shooter: 'Star Eater', crusher: 'Sun Bearer' },
  rolesByZone: [['swarmling', 'footman', 'charger', 'shooter'], usualEnemies, usualEnemies],
  rhythm: { charger: { notes: 3, finestGrid: 2 }, shooter: { notes: 6, finestGrid: 2 }, crusher: { notes: 2, finestGrid: 4 }, boss: { notes: 5, finestGrid: 2 } },
  miniBossHealth: 10000, gemWorth: 4.6, bossGold: 52,
}
