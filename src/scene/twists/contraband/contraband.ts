import { Group } from 'three'
import { livingBosses } from '../../../world/creatures'
import type { BattleEvents } from '../../../world/state'
import { contrabandOf } from '../../../world/twists/contraband/state'
import type { Frame, ReactiveLayer } from '../../frame'
import { createBursts } from './bursts'
import { songColour } from './horn'
import { createLamps } from './lamps'
import { createSack } from './sack'
import { createSearchlights } from './searchlights'
import { createSongs } from './songs'

export const createContraband = (): ReactiveLayer => {
  const lamps = createLamps()
  const songs = createSongs()
  const sack = createSack()
  const searchlights = createSearchlights()
  const bursts = createBursts()

  return {
    group: new Group().add(lamps.group, songs.group, sack.group, searchlights.mesh, bursts.mesh),
    react({ twist }: BattleEvents, frame: Frame) {
      if (!frame.battle.twist) return
      for (const { kind, position } of twist) {
        if (!position) continue
        if (kind === 'gathered') songs.draw(position)
        if (kind === 'delivered') bursts.burst(position, 45, 6, songColour(frame.palette))
        if (kind === 'scattered' || kind === 'stolen' || kind === 'pocketed') bursts.burst(position, 14, 2, songColour(frame.palette))
        const boss = kind === 'fired' ? livingBosses(frame.battle)[0] : undefined
        if (boss) bursts.shoot(position, boss.position, songColour(frame.palette))
      }
    },
    update(frame: Frame) {
      if (!frame.battle.twist) return
      const state = contrabandOf(frame.battle)
      lamps.update(frame, state)
      songs.update(frame, state)
      sack.update(frame, state)
      searchlights.update(frame, state)
      bursts.update(frame)
    },
  }
}
