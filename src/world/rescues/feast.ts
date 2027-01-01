import { distanceBetween } from '../maths'
import type { Rescue } from './rescue'

export const feastReach = 11

const slainToWake = 20

export const feast: Rescue = {
  place: 'openGround',
  ringReach: feastReach,
  solidReach: 1.7,
  begin: () => ({ kind: 'feast', slain: 0 }),
  advance: ({ captive: { share } }) => share === 1,
  whenSlain: (captive, { position }) => {
    const { task, cell } = captive
    if (task.kind !== 'feast' || distanceBetween(position, cell.centre) > feastReach) return
    task.slain = Math.min(slainToWake, task.slain + 1)
    captive.share = task.slain / slainToWake
  },
  tally: ({ task }) => (task.kind === 'feast' ? `${task.slain} of ${slainToWake} slain` : ''),
}
