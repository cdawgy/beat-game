import { Color, Group } from 'three'
import { currentSettings } from '../../../profile/profile'
import type { BattleEvents } from '../../../world/state'
import { ringDanceOf } from '../../../world/twists/ringDance/state'
import type { Frame, ReactiveLayer } from '../../frame'
import { createChips } from './chips'
import { createDancers } from './dancers'
import { createLoop } from './loop'
import { createStones } from './stones'

const grey = new Color('#c4bfd2')
const gold = new Color('#fff0a0')

export const createRingDance = (): ReactiveLayer => {
  const dancers = createDancers()
  const stones = createStones()
  const loop = createLoop()
  const chips = createChips()

  return {
    group: new Group().add(dancers.group, stones.group, loop.group, chips.mesh),
    react({ twist }: BattleEvents, frame: Frame) {
      if (!frame.battle.twist) return
      for (const { kind, position } of twist) {
        if (!position) continue
        if (kind === 'woke') chips.burst(position, 10, gold)
        if (kind === 'stoned') chips.burst(position, 14, grey)
        if (kind === 'sang') chips.burst(position, 24, gold)
        if (kind === 'stopped' || kind === 'silenceCalled') chips.burst(position, 24, frame.palette[1])
      }
    },
    update(frame: Frame) {
      if (!frame.battle.twist) return
      const state = ringDanceOf(frame.battle)
      dancers.update(frame, state)
      stones.update(frame, state)
      loop.update(state)
      chips.update(frame.seconds, currentSettings().reducedMotion)
    },
  }
}
