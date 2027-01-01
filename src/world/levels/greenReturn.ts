import { ashFlats } from '../realms/ashFlats'
import { baobabRoad } from '../realms/baobabRoad'
import { termiteCity } from '../realms/termiteCity'
import { reedRiver } from '../realms/reedRiver'
import { hollowTree } from '../realms/hollowTree'
import type { Level } from './level'

export const greenReturn: Level = {
  id: 'greenReturn',
  name: 'The Green Return',
  description: 'The land is ash. What you cut down gives its colour back.',
  victory: 'The land is green again',
  realms: [ashFlats, baobabRoad, termiteCity, reedRiver, hollowTree],
  prizes: { weapon: 'graspingRoots', relic: 'trollBlood' },
  hiddenHero: {
    hero: 'oda', realm: 'termiteCity', rescue: 'deadRoots', needs: 'moonblade',
    hint: 'Buried under dead roots in the Termite City. Only the Moonblade can cut her free.',
    nearby: 'Cut the roots with the Moonblade.',
  },
}
