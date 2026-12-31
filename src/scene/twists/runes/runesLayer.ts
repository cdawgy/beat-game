import { Group } from 'three'
import { sealedMapOf } from '../../../world/mapOf'
import { runesOf, type RunesState } from '../../../world/runes/state'
import type { BattleEvents } from '../../../world/state'
import type { Frame, ReactiveLayer } from '../../frame'
import { createDialFaces } from './dialFaces'
import { createRuneBursts } from './runeBursts'
import { createRuneStones } from './runeStones'
import { createSweepLine } from './sweepLine'

export const createRunesLayer = (): ReactiveLayer => {
  const stones = createRuneStones()
  const line = createSweepLine()
  const bursts = createRuneBursts()
  const group = new Group().add(stones.group, line.group, bursts.group)
  let dials: ReturnType<typeof createDialFaces> | undefined
  let builtFor: RunesState | undefined

  return {
    group,
    react(events: BattleEvents, frame: Frame) {
      bursts.react(events, frame)
    },
    update(frame: Frame) {
      const state = runesOf(frame.battle)
      if (state && state !== builtFor) {
        builtFor = state
        dials = createDialFaces(sealedMapOf(frame.battle), state.dials)
        group.add(dials.group)
      }
      const shown = frame.battle.stage === 'bossDefeated' ? null : state
      stones.update(shown, frame)
      line.update(shown, frame)
      bursts.update(shown, frame)
      if (state) dials?.update(state, frame)
    },
  }
}
