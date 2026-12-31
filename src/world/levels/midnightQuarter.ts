import { lamplitParade } from '../realms/lamplitParade'
import { velvetArcade } from '../realms/velvetArcade'
import { barrelYards } from '../realms/barrelYards'
import { rooftopClub } from '../realms/rooftopClub'
import { blueCellar } from '../realms/blueCellar'
import type { Level } from './level'

export const midnightQuarter: Level = {
  id: 'midnightQuarter',
  name: 'The Midnight Quarter',
  description: 'A town where it is always midnight. Fight inside the moving spotlight, where your blows count most and everyone comes for you.',
  victory: 'The sun comes up',
  realms: [lamplitParade, velvetArcade, barrelYards, rooftopClub, blueCellar],
  prizes: { weapon: 'shadowTwin', relic: 'wanderersCloak' },
  hiddenHero: { hero: 'remy', realm: 'rooftopClub' },
}
