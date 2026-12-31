import { Color, Group } from 'three'
import { currentSettings } from '../../../profile/profile'
import { currentRealm } from '../../../world/progress'
import type { BattleEvents } from '../../../world/state'
import { galeOf } from '../../../world/twists/northernGale/state'
import type { Frame, ReactiveLayer } from '../../frame'
import { createChips } from '../ringDance/chips'
import { open, ride, snow, stoneLit } from './colours'
import { createGates } from './gates'
import { createHerald } from './herald'
import { createRider } from './rider'
import { createRims } from './rims'
import { createShelter } from './shelter'
import { createSnowfall } from './snowfall'

const shut = new Color('#b7c2e8')

export const createNorthernGale = (): ReactiveLayer => {
  const gates = createGates()
  const snowfall = createSnowfall()
  const herald = createHerald()
  const shelter = createShelter()
  const rider = createRider()
  const rims = createRims()
  const chips = createChips()

  return {
    group: new Group().add(gates.group, snowfall.mesh, herald.group, shelter.group, rider.mesh, rims.mesh, chips.mesh),
    react({ twist, bossFell }: BattleEvents, frame: Frame) {
      if (!frame.battle.twist) return
      for (const { kind, position } of twist) {
        if (!position) continue
        if (kind === 'gateOpened') {
          chips.burst(position, 36, ride)
          chips.burst(position, 24, open)
        }
        if (kind === 'gateShut') chips.burst(position, 10, shut)
        if (kind === 'boost') chips.burst(position, 20, ride)
        if (kind === 'stoneCracks') chips.burst(position, 12, snow)
        if (kind === 'stoneBroke') chips.burst(position, 40, stoneLit)
      }
      if (bossFell && currentRealm(frame.battle).boss === 'oldNorthWind') snowfall.thaw()
    },
    update(frame: Frame) {
      if (!frame.battle.twist) return
      const state = galeOf(frame.battle)
      const isCalm = currentSettings().reducedMotion
      gates.update(state, frame, isCalm)
      snowfall.update(state, frame.player.position, frame.seconds, isCalm)
      herald.update(state, frame, isCalm)
      shelter.update(state, frame, isCalm)
      rider.update(state, frame, isCalm)
      rims.update(frame.battle.strikes)
      chips.update(frame.seconds, isCalm)
    },
  }
}
