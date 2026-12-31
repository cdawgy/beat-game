import { Group } from 'three'
import { fallingStarsOf, type FallingStarsState } from '../../../world/fallingStars/state'
import { sealedMapOf } from '../../../world/mapOf'
import type { BattleEvents } from '../../../world/state'
import type { Frame, ReactiveLayer } from '../../frame'
import { createCraters } from './craters'
import { createFallers } from './fallers'
import { createThrones } from './thrones'

export const createStarsLayer = (): ReactiveLayer => {
  const fallers = createFallers()
  const craters = createCraters()
  const group = new Group().add(fallers.group, craters.group)
  let thrones: ReturnType<typeof createThrones> | undefined
  let builtFor: FallingStarsState | undefined

  const build = (frame: Frame) => {
    const state = fallingStarsOf(frame.battle)
    if (!state || builtFor) return
    builtFor = state
    thrones = createThrones(sealedMapOf(frame.battle), state.thrones)
    group.add(thrones.group)
  }

  return {
    group,
    react(events: BattleEvents, frame: Frame) {
      build(frame)
      for (const { kind, position } of events.twist) {
        if (!position) continue
        if (kind === 'starLanded') fallers.land(position)
        else if (kind === 'shellStruck') thrones?.shatter(position, 24)
        else if (kind === 'throneFell') thrones?.shatter(position, 80)
      }
    },
    update(frame: Frame) {
      build(frame)
      fallers.update(frame)
      craters.update(frame)
      thrones?.update(frame)
    },
  }
}
