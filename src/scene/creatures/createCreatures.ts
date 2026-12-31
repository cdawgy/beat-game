import { Group } from 'three'
import type { ReactiveLayer } from '../frame'
import { createHorde } from './horde'

export const createCreatures = (): ReactiveLayer => {
  const group = new Group()
  const horde = createHorde()
  group.add(horde.group)
  return {
    group,
    react(events, frame) {
      horde.react(events, frame)
    },
    update(frame) {
      horde.update(frame)
    },
  }
}
