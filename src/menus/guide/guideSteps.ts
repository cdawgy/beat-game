import { firstHero } from '../../world/heroes'
import { aidsNow } from '../../profile/shop'
import { slotsWith } from '../../world/runAids'
import { guidePictures, type Picture } from './guidePictures'

export type GuideStep = { title: string; text: string; draw: () => Picture }

const hero = firstHero.name.replace(/^The /, 'the ')

const describeCards = (slots: number) => `Fallen enemies drop gems. Collect enough to level up, then take one card. You can carry ${slots} weapons and ${slots} relics.`

export const guideSteps: GuideStep[] = [
  { title: 'Pick a hero', text: `Every hero starts with a weapon and a gift of their own. You begin with ${hero}. The others are hidden in the levels, waiting for you to free them.`, draw: guidePictures.chooseHero },
  { title: 'You steer, your weapons strike', text: 'Just keep moving. Your weapons attack by themselves, always on the beat.', draw: guidePictures.steer },
  { title: 'Grab gems, choose a card', get text() { return describeCards(slotsWith(aidsNow())) }, draw: guidePictures.collect },
  { title: 'Evolve your weapons', text: 'Every weapon has one relic that matches it, named on its card. Raise the weapon to its highest level, carry the relic, then open a chest.', draw: guidePictures.evolve },
  { title: 'Finish the quest, beat the boss', text: 'Each realm has its own quest, and an arrow shows the way. Finish it to reach the boss. Five realms make a level.', draw: guidePictures.travel },
  { title: 'See red? Step out', text: 'A red mark shows where a blow will land. You hear its rhythm once as a warning, and one bar later it hits.', draw: guidePictures.dodge },
]
