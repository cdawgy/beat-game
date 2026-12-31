import { usualEnemies, type Realm } from './realm'
import { idm } from '../../music/genres/idm/set'

const wallSpacing = 30
const gapSpacing = 36

export const glassCanyon: Realm = {
  id: 'glassCanyon', name: 'The Glass Canyon', arenaName: 'The Prism Floor', boss: 'splinter', bossName: 'The Splinter',
  set: idm, smash: 'breakingIce', palette: ['#9ff0ff', '#c8a8ff', '#fff2a0'],
  twist: 'echo',
  quest: {
    kind: 'huntTheWardens',
    story: 'Three wardens polish the glass so that every voice comes back. Break them, and the Splinter must answer for itself.',
    objective: 'Hunt the three wardens',
  },
  terrain: ({ calm, rough, random }) => {
    const angle = 0.5 + random() * 0.7
    const sine = Math.sin(angle)
    const cosine = Math.cos(angle)
    const laneAt = (x: number, z: number) => {
      const across = (x * cosine + z * sine + calm(x / 70, z / 70) * 16) / wallSpacing
      const along = z * cosine - x * sine
      return { wall: Math.round(across), fromWall: Math.abs(across - Math.round(across)) * wallSpacing, fromMiddle: Math.abs(across - Math.floor(across) - 0.5) * wallSpacing, along }
    }
    return {
      deepShare: 0, shallowShare: 0.1, mountainShare: 0.17, tallestHill: 3, terraces: 3, obstacles: 130,
      wetness: (x, z) => 1 - laneAt(x, z).fromMiddle / 5 + rough(x / 30, z / 30) * 0.7,
      ruggedness: (x, z) => {
        const { wall, fromWall, along } = laneAt(x, z)
        const isGap = Math.sin((along / gapSpacing) * Math.PI * 2 + wall * 2.4) > 0.45
        return (isGap ? -1 : 1 - fromWall / 4) + rough(x / 12 + 30, z / 12) * 0.25
      },
      rise: (x, z) => 0.3 + calm(x / 44, z / 44 + 17) * 0.9 + rough(x / 20, z / 20) * 0.2,
    }
  },
  enemyNames: { swarmling: 'Glass Mite', footman: 'Prism Man', charger: 'Shard Ram', shooter: 'Light Splitter', crusher: 'Geode Hulk' },
  rolesByZone: [['swarmling', 'shooter'], ['swarmling', 'shooter', 'footman', 'crusher'], usualEnemies],
  rhythm: { charger: { notes: 2, finestGrid: 4 }, shooter: { notes: 4, finestGrid: 2 }, crusher: { notes: 1, finestGrid: 4 }, boss: { notes: 3, finestGrid: 4 } },
  miniBossHealth: 1550, gemWorth: 1.6, bossGold: 32,
}
