import { scaleDunes } from '../realms/scaleDunes'
import { serpentsBrow } from '../realms/serpentsBrow'
import { serpentsGut } from '../realms/serpentsGut'
import { shedSkin } from '../realms/shedSkin'
import { venomGardens } from '../realms/venomGardens'
import type { Level } from './level'

export const serpentsBack: Level = {
  id: 'serpentsBack',
  name: "The Serpent's Back",
  description: 'The desert has no floor. Cross the sleeping serpent from tail to head before it finishes turning over.',
  victory: 'The serpent sleeps again',
  realms: [scaleDunes, shedSkin, venomGardens, serpentsGut, serpentsBrow],
  prizes: { weapon: 'serpentWhip', relic: 'vampireFang' },
  hiddenHero: { hero: 'ysolde', realm: 'serpentsGut' },
}
