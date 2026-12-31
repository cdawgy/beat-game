import type { TwistMoment } from '../twists/twist'
import type { TideState } from './state'
import { graceBars, isFlooded } from './water'

const stingPerBar = 3

export const stingInTheFlood = (tide: TideState, { battle, player, from, to }: TwistMoment) => {
  tide.stingDue = 0
  if (!isFlooded(battle, player.position)) {
    tide.wetSince = null
    return
  }
  tide.wetSince ??= to
  const line = Math.floor(to)
  if (line > Math.floor(from) && line - tide.wetSince >= graceBars) tide.stingDue = stingPerBar
}
