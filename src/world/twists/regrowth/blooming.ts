import { shove } from '../../creatures'
import { distanceBetween } from '../../maths'
import { dropPickup } from '../../pickups'
import { finishStep } from '../../quests/questStep'
import type { TwistMoment } from '../twist'
import { fieldReach, shareOfPart, shareToBloom, type Field, type Part } from './fields'
import { colours } from './sheet'
import type { RegrowthState } from './state'

const pushStrength = 70

const celebrate = (moment: TwistMoment, field: Field, landmark: number) => {
  const { battle } = moment
  field.isBloomed = true
  if (field.wasThreatened && !field.hasWithered && !battle.feats.includes('nothingWithered')) battle.feats.push('nothingWithered')
  dropPickup(battle, 'potion', field.centre, 1)
  for (const enemy of battle.enemies) if (distanceBetween(enemy.position, field.centre) <= fieldReach) shove(enemy, field.centre, pushStrength)
  if (!battle.quest.isComplete) finishStep(moment, landmark)
}

const fill = ({ patches }: RegrowthState, part: Part) => {
  part.isBloomed = true
  for (const patch of part.patches) patches[patch] = colours.bloomed
}

export const bloomReadyFields = (moment: TwistMoment, state: RegrowthState) => {
  state.fields.forEach((field, landmark) => {
    if (field.isBloomed) return
    for (const part of field.parts) {
      if (part.isBloomed || shareOfPart(part, state.patches) < shareToBloom) continue
      fill(state, part)
      state.marked = state.marked.filter((patch) => !part.patches.includes(patch))
      moment.events.twist.push({ kind: 'bloomed', position: { ...part.centre } })
      moment.events.cues.push({ voice: 'bell', bar: Math.floor(moment.to) + 0.25, step: 4 })
    }
    if (field.parts.every((part) => part.isBloomed)) celebrate(moment, field, landmark)
  })
}
