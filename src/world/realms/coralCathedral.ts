import type { Realm } from './realm'
import { celtic } from '../../music/genres/celtic/set'

const reefSpacing = 62
const ringSpacing = 26

export const coralCathedral: Realm = {
  id: 'coralCathedral', name: 'The Coral Cathedral', arenaName: 'The Choir Loft', boss: 'shellChoir', twist: 'tide',
  bossName: 'The Choir of Shells',
  set: celtic, smash: 'burstingMushroom', palette: ['#ff7ac0', '#30e0d0', '#ffd8f0'],
  quest: {
    kind: 'lightTheBeacons',
    story: 'The choir sang the tide to sleep until the king broke his word. Light three lamps in the reef and it will sing for you, loudly.',
    objective: 'Light the three beacons',
  },
  terrain: ({ calm, rough, second, random }) => {
    const shiftX = random() * reefSpacing
    const shiftZ = random() * reefSpacing
    const reefAt = (x: number, z: number) => {
      const fromX = ((((x + shiftX) % reefSpacing) + reefSpacing) % reefSpacing) - reefSpacing / 2
      const fromZ = ((((z + shiftZ) % reefSpacing) + reefSpacing) % reefSpacing) - reefSpacing / 2
      const away = Math.hypot(fromX, fromZ) + second(x / 44, z / 44) * 7
      return { crest: Math.cos((away / ringSpacing) * Math.PI * 2), bearing: Math.atan2(fromX, fromZ), away }
    }
    return {
      deepShare: 0.04, shallowShare: 0.07, mountainShare: 0.1, tallestHill: 3.8, terraces: 3, obstacles: 170,
      wetness: (x, z) => -reefAt(x, z).crest * 0.45 + rough(x / 34, z / 34),
      ruggedness: (x, z) => {
        const { crest, bearing, away } = reefAt(x, z)
        const wall = away > ringSpacing * 0.7 && Math.cos(bearing * 4) < 0.45 ? crest : -0.6
        return wall + rough(x / 24 + 60, z / 24) * 0.8
      },
      rise: (x, z) => 0.5 + reefAt(x, z).crest * 0.38 + calm(x / 48, z / 48 + 17) * 0.35,
    }
  },
  enemyNames: { swarmling: 'Sea Sprite', footman: 'Pearl Monk', charger: 'Seahorse Knight', shooter: 'Conch Piper', crusher: 'Coral Golem' },
  rolesByZone: [['footman', 'shooter', 'charger'], ['swarmling', 'footman', 'shooter', 'charger'], ['swarmling', 'footman', 'charger', 'shooter', 'crusher']],
  rhythm: { charger: { notes: 3, finestGrid: 2 }, shooter: { notes: 5, finestGrid: 2 }, crusher: { notes: 2, finestGrid: 4 }, boss: { notes: 4, finestGrid: 2 } },
  miniBossHealth: 5700, gemWorth: 3.6, bossGold: 40,
}
