import { Group } from 'three'
import { statuesOf } from '../../../world/twists/musicalStatues/state'
import type { Frame, ReactiveLayer } from '../../frame'
import { createWatch } from './eye'
import { createHedges } from './hedges'
import { createLantern } from './lantern'
import { createLines } from './lines'
import { createMarks } from './marks'

export const createMusicalStatues = (): ReactiveLayer => {
  const hedges = createHedges()
  const lines = createLines()
  const lantern = createLantern()
  const watch = createWatch()
  const marks = createMarks()

  return {
    group: new Group().add(hedges.group, lines.mesh, lantern.group, watch.group, ...marks.meshes),
    react() {},
    update(frame: Frame) {
      if (!frame.battle.twist) return
      const state = statuesOf(frame.battle)
      hedges.update(frame, state.walls)
      lines.update(frame, state.coming)
      lantern.update(frame, state.lanternHall)
      watch.update(frame, state)
      marks.update(frame, state)
    },
  }
}
