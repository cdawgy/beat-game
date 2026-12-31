import type { Realm } from './realm'
import { seaShanty } from '../../music/genres/seaShanty/set'

const shoalSpacing = 40

export const wreckShoals: Realm = {
  id: 'wreckShoals', name: 'The Wreck Shoals', arenaName: "The Captain's Graveyard", boss: 'deadCaptain', twist: 'tide',
  bossName: "The Dead Crew's Captain",
  set: seaShanty, smash: 'splinteringWood', palette: ['#e8843a', '#3fc09a', '#f4e0b8'],
  quest: {
    kind: 'twist', landmarkCount: 3, landmarkRadius: 9,
    story: "Every ship that tried to silence the bells lies broken here. Ring the three of them again, over the crews' objections.",
    objective: 'Ring the drowned bells',
  },
  terrain: ({ calm, rough, random }) => {
    const luck = Array.from({ length: 256 }, () => random())
    const luckOf = (column: number, row: number, purpose: number) => luck[(column * 37 + row * 61 + purpose * 101) & 255]
    const shoalAt = (x: number, z: number) => {
      const column = Math.floor(x / shoalSpacing)
      const row = Math.floor(z / shoalSpacing)
      let crown = 0
      for (let down = row - 1; down <= row + 1; down++) {
        for (let across = column - 1; across <= column + 1; across++) {
          const middleX = (across + 0.2 + luckOf(across, down, 1) * 0.6) * shoalSpacing
          const middleZ = (down + 0.2 + luckOf(across, down, 2) * 0.6) * shoalSpacing
          const reach = 17 + luckOf(across, down, 3) * 11
          const share = 1 - ((x - middleX) ** 2 + (z - middleZ) ** 2) / reach ** 2
          crown = Math.max(crown, share * (0.45 + luckOf(across, down, 4) * 0.55))
        }
      }
      return crown
    }
    return {
      deepShare: 0.07, shallowShare: 0.06, mountainShare: 0.07, tallestHill: 4, terraces: 3, obstacles: 170,
      wetness: (x, z) => -shoalAt(x, z) + rough(x / 34, z / 34) * 0.7,
      ruggedness: (x, z) => rough(x / 22 + 31, z / 22) + shoalAt(x, z) * 0.3,
      rise: (x, z) => 0.1 + shoalAt(x, z) * 0.95 + calm(x / 30, z / 30 + 17) * 0.2,
    }
  },
  enemyNames: { swarmling: 'Bilge Rat', footman: 'Rope Hand', charger: "Ship's Boar", shooter: 'Gunner', crusher: 'Anchor Bearer' },
  rolesByZone: [['swarmling', 'charger', 'footman'], ['swarmling', 'charger', 'footman', 'shooter'], ['swarmling', 'footman', 'charger', 'shooter', 'crusher']],
  rhythm: { charger: { notes: 2, finestGrid: 2 }, shooter: { notes: 4, finestGrid: 2 }, crusher: { notes: 1, finestGrid: 4 }, boss: { notes: 3, finestGrid: 4 } },
  miniBossHealth: 2850, gemWorth: 2.4, bossGold: 36,
}
