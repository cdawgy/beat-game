import type { TrackSet } from '../trackSet'

export const club: TrackSet = {
  id: 'club',
  genre: 'Club',
  key: 'D',
  tempo: { start: 132, end: 136, boss: 138 },
  enemyLevel: 0.68,
  travel: [
    {
      name: 'baltimoreClub', subgenre: 'Baltimore club', mode: 'phrygian', swing: 0.12, mix: { volume: 0.75 },
      groove: {
        kick: [0, 8, 11, 14, 4, 3, 6],
        snare: [12, 4, 14, 15, 7, 10, 9, 2, 8],
        hats: [2, 10, 14, 6, 15, 12, 0, 3, 4, 7],
        bass: [0, 8, 14, 4, 11, 12, 2, 3, 5, 7],
        hook: [8, 0, 4, 12, 2, 14, 6, 10],
      },
    },
    {
      name: 'jerseyClub', subgenre: 'Jersey club', mode: 'phrygian', swing: 0.04, mix: { volume: 0.7 },
      groove: {
        kick: [0, 8, 4, 11, 14, 10, 3],
        snare: [4, 12, 14, 11, 15, 7, 8, 10, 13],
        hats: [2, 6, 14, 10, 15, 9, 11, 0, 1, 3],
        bass: [0, 8, 11, 14, 4, 3, 6, 2, 10, 13],
        hook: [8, 0, 14, 2, 12, 4, 6, 10, 1, 15],
      },
    },
    {
      name: 'jerseyDrill', subgenre: 'Jersey drill', mode: 'phrygian', swing: 0.06, mix: { volume: 0.7 },
      groove: {
        kick: [0, 4, 8, 11, 14, 6],
        snare: [8, 14, 15, 12, 11, 6],
        hats: [6, 14, 0, 3, 8, 11, 10, 15],
        bass: [0, 10, 6, 12, 14, 3, 13, 8, 11],
        hook: [0, 8, 4, 12, 2, 6, 10],
      },
    },
  ],
  boss: {
    name: 'phillyClub', subgenre: 'Philly club', mode: 'phrygian', swing: 0.04, mix: { volume: 0.6 },
    groove: {
      kick: [0, 8, 11, 14, 4, 6, 3],
      snare: [12, 4, 15, 14, 10, 7, 13],
      hats: [2, 6, 10, 14, 1, 5, 9, 13, 0, 3],
      bass: [0, 8, 11, 14, 2, 5, 10, 13, 3, 4],
      hook: [0, 8, 12, 4, 2, 6, 14],
    },
  },
}
