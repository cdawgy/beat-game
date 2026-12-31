import { usualEnemies, type Realm } from './realm'
import { tango } from '../../music/genres/tango/set'

const gallerySpacing = 27

export const shedSkin: Realm = {
  id: 'shedSkin', name: 'The Shed Skin', arenaName: 'The Silk Ballroom', boss: 'twoDancers', bossName: 'The Two Dancers',
  set: tango, smash: 'splinteringWood', palette: ['#fff1d8', '#a8244e', '#e8a0b0'],
  twist: 'coils',
  quest: {
    kind: 'thinTheHorde',
    story: 'The serpent left a whole skin behind, long and hollow as a palace. Its old tenants still dance in it.',
    objective: 'Clear the dancers from the halls of skin',
  },
  terrain: ({ calm, rough, second, random }) => {
    const shift = random() * gallerySpacing
    const lineOf = (x: number, z: number) => (z + x * 0.55 + shift + Math.sin(x / 22) * 8 + second(x / 70, z / 70) * 7) / gallerySpacing
    return {
      deepShare: 0.04, shallowShare: 0.13, mountainShare: 0.13, tallestHill: 1.8, terraces: 2, obstacles: 130,
      wetness: (x, z) => rough(x / 30, z / 30),
      ruggedness: (x, z) => {
        const place = lineOf(x, z)
        const fromWall = Math.abs(place - Math.round(place)) * gallerySpacing
        const along = (x + Math.round(place) * 17 + 400) / 36
        const isDoorway = Math.abs(along - Math.round(along)) * 36 < 6.5
        return (isDoorway ? -1 : Math.max(-1, 1.4 - fromWall / 2.6)) + rough(x / 22 + 40, z / 22) * 0.45
      },
      rise: (x, z) => 0.4 + calm(x / 40, z / 40 + 17) * 0.8,
    }
  },
  enemyNames: { swarmling: 'Silk Moth', footman: 'Skin Dancer', charger: 'Red Bull', shooter: 'Fan Thrower', crusher: 'Veiled Matron' },
  rolesByZone: [['swarmling', 'footman', 'charger'], ['swarmling', 'footman', 'charger', 'crusher'], usualEnemies],
  rhythm: { charger: { notes: 2, finestGrid: 4 }, shooter: { notes: 4, finestGrid: 2 }, crusher: { notes: 1, finestGrid: 4 }, boss: { notes: 3, finestGrid: 4 } },
  miniBossHealth: 1550, gemWorth: 1.6, bossGold: 32,
}
