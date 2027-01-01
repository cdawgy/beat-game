import { distanceBetween } from '../maths'
import { mapBeforeAnyFall } from '../mapOf'
import { spotsAround } from './openSpot'
import type { Rescue } from './rescue'
import { isBeside } from './waiting'

const pageCount = 3
const findingReach = 2
const scattered = { least: 15, most: 34, apart: 18 }

export const lostPages: Rescue = {
  place: 'openGround',
  workReach: scattered.most + 4,
  begin: (battle, { centre }) => ({
    kind: 'pages', carried: 0, returned: 0,
    pages: spotsAround(mapBeforeAnyFall(battle), centre, pageCount, scattered, 'pages').map((position) => ({ position, isFound: false })),
  }),
  advance: (moment) => {
    const { captive, player, isOnBeat } = moment
    const { task } = captive
    if (task.kind !== 'pages') return false
    for (const page of task.pages) {
      if (page.isFound || distanceBetween(page.position, player.position) > findingReach) continue
      page.isFound = true
      task.carried += 1
    }
    if (isOnBeat && task.carried && isBeside(moment)) {
      task.carried -= 1
      task.returned += 1
    }
    const found = task.pages.filter(({ isFound }) => isFound).length
    captive.share = (found + task.returned) / (pageCount * 2)
    return task.returned === pageCount
  },
  tally: ({ task }) => {
    if (task.kind !== 'pages') return ''
    return task.carried ? `${task.carried} carried, ${task.returned} of ${pageCount} back` : `${task.returned} of ${pageCount} pages back`
  },
}
