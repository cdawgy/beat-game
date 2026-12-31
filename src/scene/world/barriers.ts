import { Color, Group } from 'three'
import { isLastPathOpen } from '../../world/climb/climbClock'
import { heightAt } from '../../world/mapOf'
import type { Point } from '../../world/maths'
import type { RealmMap } from '../../world/realmMap'
import type { Frame } from '../frame'
import { createBarrier } from './barrier'

const sealHeight = 5.2
const doorHeight = 3
const dissolveRate = 0.8

const createStandingBarrier = (map: RealmMap, at: Point, width: number, height: number) => {
  const barrier = createBarrier(width, height)
  barrier.mesh.position.set(at.x, heightAt(map, at), at.z)
  return barrier
}

const doorWidthOf = ({ arena, arenaEntrance, corridorWidth }: RealmMap) => {
  const chord = 2 * Math.sqrt(Math.max(0, arena.radius ** 2 - (arenaEntrance.z - arena.position.z) ** 2)) + 1
  return Math.max(chord, corridorWidth + 2)
}

export const createBarriers = (map: RealmMap) => {
  const seal = createStandingBarrier(map, map.corridorEntrance, map.corridorWidth + 0.6, sealHeight)
  const door = createStandingBarrier(map, map.arenaEntrance, doorWidthOf(map), doorHeight)
  const colour = new Color()
  let sealGone = 0
  let doorGone = 1
  let hasLooked = false

  return {
    group: new Group().add(seal.mesh, door.mesh),
    update(frame: Frame) {
      const { battle, palette, seconds } = frame
      colour.copy(palette[2]).lerp(palette[1], 0.5)
      const isOpen = battle.quest.isComplete || isLastPathOpen(battle)
      const isSummitShut = battle.stage !== 'travelling' || (isLastPathOpen(battle) && !battle.quest.isComplete)
      if (!hasLooked) sealGone = isOpen ? 1 : 0
      hasLooked = true
      sealGone = Math.min(1, Math.max(0, sealGone + (isOpen ? seconds : -seconds) * dissolveRate))
      doorGone = Math.min(1, Math.max(0, doorGone + (isSummitShut ? -seconds * 1.6 : seconds)))
      seal.update(frame, sealGone, colour)
      door.update(frame, doorGone, colour)
    },
  }
}
