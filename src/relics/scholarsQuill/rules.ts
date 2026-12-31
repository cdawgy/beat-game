import { achieve } from '../../profile/deedKinds'
import type { Passive } from '../../world/arsenalTypes'

export const scholarsQuill: Passive = {
  name: "Scholar's Quill", rune: 'ᚫ', colour: '#f0e0b0',
  introduction: 'Gems are worth 6% more XP.',
  maxLevel: 5,
  powers: { learning: 0.06 },
  deed: achieve('fullSack', 'Deliver a full sack of 20 songs at once.'),
}
