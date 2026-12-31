import { carriedLight } from './carriedLight'
import { currentRealm } from '../progress'
import type { Battle } from '../state'
import { coils } from './coils'
import { fallingStars } from './fallingStars'
import { tide } from './tide'
import { runes } from './runes'
import { contraband } from './contraband/contraband'
import { musicalStatues } from './musicalStatues/musicalStatues'
import { spotlight } from './spotlight/spotlight'
import { regrowth } from './regrowth/regrowth'
import { ringDance } from './ringDance/ringDance'
import { northernGale } from './northernGale/northernGale'
import type { Twist } from './twist'
import { echo } from './echo'

export const twists = {
  get coils() { return coils },
  get echo() { return echo },
  get fallingStars() { return fallingStars },
  get tide() { return tide },
  get runes() { return runes },
  get carriedLight() { return carriedLight },
  get musicalStatues() {
    return musicalStatues
  },
  get contraband() {
    return contraband
  },
  get spotlight() {
    return spotlight
  },
  get regrowth() {
    return regrowth
  },
  get ringDance() {
    return ringDance
  },
  get northernGale() {
    return northernGale
  },
} satisfies Record<string, Twist>

export type TwistId = keyof typeof twists

export const twistOf = (at: Pick<Battle, 'levelId' | 'realmIndex'>): Twist | null => {
  const { twist } = currentRealm(at)
  return twist ? twists[twist] : null
}
