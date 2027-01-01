import { raisePack } from '../enemies'
import { mapBeforeAnyFall } from '../mapOf'
import { distanceBetween } from '../maths'
import { createRandom } from '../seededRandom'
import { spotsAround } from './openSpot'
import type { Rescue } from './rescue'

export const barsToOpenBox = 1
export const boxReach = 1.9

const boxCount = 3
const standing = { least: 5, most: 9, apart: 7.5 }

export const threeBoxes: Rescue = {
  place: 'openGround',
  begin: (battle, { centre }) => ({
    kind: 'boxes', opened: 0,
    rightBox: Math.floor(createRandom(`${battle.seed}:${battle.realmIndex}:rightBox`)() * boxCount),
    boxes: spotsAround(mapBeforeAnyFall(battle), centre, boxCount, standing, 'boxes').map((position) => ({ position, barsBeside: 0 })),
  }),
  advance: ({ battle, captive, player, from, to, isOnBeat, events }) => {
    const { task } = captive
    if (task.kind !== 'boxes') return false
    task.boxes.forEach((box) => {
      const isHere = distanceBetween(box.position, player.position) < boxReach
      box.barsBeside = Math.max(0, box.barsBeside + (isHere ? to - from : from - to))
    })
    const opening = task.boxes.findIndex(({ barsBeside }) => barsBeside >= barsToOpenBox)
    if (!isOnBeat || opening < 0) return false
    events.smashed.push({ ...task.boxes[opening].position })
    if (opening === task.rightBox) {
      captive.share = 1
      return true
    }
    raisePack(battle, 'swarmling', task.boxes[opening].position)
    task.opened += 1
    task.rightBox = (opening + 1 + (task.opened % 2)) % boxCount
    task.boxes.forEach((box) => (box.barsBeside = 0))
    return false
  },
}
