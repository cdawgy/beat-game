import type { Passive } from '../../world/arsenalTypes'

export const everburningCandle: Passive = {
  name: 'Everburning Candle', rune: 'ᚨ', colour: '#ffd96b',
  introduction: 'Effects last longer, and every hit leaves a burn.',
  maxLevel: 5,
  powers: { duration: 0.16, burn: 0.12 },
}
