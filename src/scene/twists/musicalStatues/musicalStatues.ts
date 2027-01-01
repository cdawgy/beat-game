import { Color, Group } from 'three'
import { currentSettings } from '../../../profile/profile'
import type { BattleEvents } from '../../../world/state'
import type { ObjectiveKind, ObjectiveState } from '../../../world/twists/musicalStatues/objectives/objective'
import { statuesOf } from '../../../world/twists/musicalStatues/state'
import type { Frame, ReactiveLayer } from '../../frame'
import { createChips } from '../ringDance/chips'
import { createCloche } from './cloche'
import { createDanceTiles } from './danceTiles'
import { createWatch } from './eye'
import { createHedges } from './hedges'
import { createLantern } from './lantern'
import { createLines } from './lines'
import { createMarks } from './marks'
import { createMaskedGuests } from './maskedGuests'
import { createQueensKeys } from './queensKeys'

const bursts: Record<string, { count: number; colour: Color }> = {
  crown: { count: 24, colour: new Color('#ffe08a') },
  tileLit: { count: 3, colour: new Color('#ffffff') },
  floorLit: { count: 24, colour: new Color('#ff8ad8') },
  unmasked: { count: 24, colour: new Color('#ffe27a') },
  wrongGuest: { count: 12, colour: new Color('#ff4040') },
  keyPlayed: { count: 8, colour: new Color('#ffffff') },
  wrongKey: { count: 12, colour: new Color('#ff4040') },
}

export const createMusicalStatues = (): ReactiveLayer => {
  const hedges = createHedges()
  const lines = createLines()
  const lantern = createLantern()
  const danceTiles = createDanceTiles()
  const guests = createMaskedGuests()
  const cloche = createCloche()
  const keys = createQueensKeys()
  const watch = createWatch()
  const marks = createMarks()
  const chips = createChips()

  return {
    group: new Group().add(hedges.group, lines.mesh, lantern.group, ...danceTiles.meshes, guests.group, cloche.group, keys.group, watch.group, ...marks.meshes, chips.mesh),
    react({ twist }: BattleEvents) {
      for (const { kind, position } of twist) if (position && bursts[kind]) chips.burst(position, bursts[kind].count, bursts[kind].colour)
    },
    update(frame: Frame) {
      const { battle } = frame
      if (!battle.twist) return
      const state = statuesOf(battle)
      const current = battle.stage === 'travelling' && !battle.quest.isComplete ? state.objective : null
      const shownAs = <Kind extends ObjectiveKind>(kind: Kind) => (current?.kind === kind ? (current as Extract<ObjectiveState, { kind: Kind }>) : null)
      hedges.update(frame, state.walls)
      lines.update(frame, state.coming)
      lantern.update(frame, state, shownAs('crowns'))
      danceTiles.update(frame, shownAs('danceFloor'), state.isHushed)
      guests.update(frame, shownAs('impostor'), state.isHushed)
      cloche.update(frame, shownAs('waiters'))
      keys.update(frame, shownAs('lastSong'))
      watch.update(frame, state)
      marks.update(frame, state)
      chips.update(frame.seconds, currentSettings().reducedMotion)
    },
  }
}
