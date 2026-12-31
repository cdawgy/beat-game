import { usualEnemies, type Realm } from './realm'
import { breakcore } from '../../music/genres/breakcore/set'

const tierSpacing = 32
const wallHalfDepth = 3.5

export const lastWord: Realm = {
  id: 'lastWord', name: 'The Last Word', arenaName: 'The Moonlit Stage', boss: 'firstEcho', bossName: 'Your Echo',
  set: breakcore, smash: 'breakingPottery', palette: ['#f4f1ff', '#9a1c34', '#8f9ae0'],
  twist: 'echo',
  quest: {
    kind: 'twist', landmarkCount: 3, landmarkRadius: 10,
    story: 'The theatre waits for your final line, spoken twice. Stand in both halves of it and the last curtain rises.',
    objective: 'Stand in two places',
  },
  terrain: ({ calm, rough, random }) => {
    const turn = random() * Math.PI * 2
    return {
      deepShare: 0, shallowShare: 0.05, mountainShare: 0.085, tallestHill: 4, terraces: 5, obstacles: 125,
      wetness: (x, z) => rough(x / 26, z / 26),
      ruggedness: (x, z) => {
        const distance = Math.hypot(x, z)
        const tier = Math.round(distance / tierSpacing)
        const isAisle = Math.sin(Math.atan2(x, z) * (2 + tier * 2) + turn + tier * 1.7) > 0.2
        if (!tier || isAisle) return -1 + rough(x / 20, z / 20) * 0.2
        return 1 - Math.abs(distance - tier * tierSpacing) / wallHalfDepth
      },
      rise: (x, z) => 0.15 + (Math.hypot(x, z) / 150) * 0.9 + calm(x / 40, z / 40 + 17) * 0.15,
    }
  },
  enemyNames: { swarmling: 'Loose Page', footman: 'Understudy', charger: 'Stage Horse', shooter: 'Prompter', crusher: 'Curtain Beast' },
  rolesByZone: [['swarmling', 'footman', 'charger', 'shooter'], usualEnemies, usualEnemies],
  rhythm: { charger: { notes: 3, finestGrid: 2 }, shooter: { notes: 6, finestGrid: 2 }, crusher: { notes: 2, finestGrid: 4 }, boss: { notes: 5, finestGrid: 2 } },
  miniBossHealth: 10000, gemWorth: 4.6, bossGold: 52,
}
