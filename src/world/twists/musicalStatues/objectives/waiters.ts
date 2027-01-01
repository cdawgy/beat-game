import { createEnemy } from '../../../creatures'
import { mapOf } from '../../../mapOf'
import { distanceBetween, headingBetween, type Point } from '../../../maths'
import { currentRealm } from '../../../progress'
import type { Battle, Enemy } from '../../../state'
import { chooseHall } from '../halls'
import { statuesOf } from '../state'
import type { Objective } from './objective'
import { winStep } from './winStep'

const names = ['The Soup Bearer', 'The Roast Bearer', 'The Cake Bearer']
const shareOfMiniBossHealth = 0.32
const shareThroughLid = 0.1
const openBarsAfterHush = 2
const openingsThatBreakTheLid = 3
const shareByOpening = [1, 1.5, 3]
const nearWaiter = 14
const roundOfTheTable = 7
const walkingPace = 4.5
const roomToFight = [{ x: 0, z: 0 }, { x: 6, z: 0 }, { x: -6, z: 0 }, { x: 0, z: 6 }, { x: 0, z: -6 }]

export type WaitersState = { kind: 'waiters'; waiter: Enemy | null; openings: number; isOpen: boolean; isNear: boolean }

export const waitersOf = (battle: Battle) => statuesOf(battle).objective as WaitersState

const walkTheRound = ({ home, position }: Enemy): Point => {
  const centre = home ?? position
  const angle = Math.atan2(position.x - centre.x, position.z - centre.z) + 0.5
  const next = { x: centre.x + Math.sin(angle) * roundOfTheTable, z: centre.z + Math.cos(angle) * roundOfTheTable }
  const { x, z } = headingBetween(position, next)
  return { x: x * walkingPace, z: z * walkingPace }
}

const sendWaiter = (battle: Battle, player: Point): WaitersState => {
  const place = chooseHall(mapOf(battle), player, roomToFight)
  const health = currentRealm(battle).miniBossHealth * shareOfMiniBossHealth
  const waiter: Enemy = { ...createEnemy('footman', place, 0), isWarden: true, title: names[battle.quest.stepsDone], home: { ...place }, health, fullHealth: health }
  battle.enemies.push(waiter)
  return { kind: 'waiters', waiter, openings: 0, isOpen: false, isNear: false }
}

const isLidOff = (battle: Battle, { openings }: WaitersState) => {
  const { isHushed, clock } = statuesOf(battle)
  return isHushed || openings >= openingsThatBreakTheLid || (openings > 0 && clock.bar > 0 && clock.bar <= openBarsAfterHush)
}

export const waiters: Objective = {
  begin: (battle, { position }) => sendWaiter(battle, position),
  atHush({ battle }) {
    waitersOf(battle).openings += 1
  },
  advance(moment) {
    const { battle, player: { position } } = moment
    const state = waitersOf(battle)
    const { waiter } = state
    if (battle.quest.isComplete || !waiter) return
    if (waiter.health > 0 && battle.enemies.includes(waiter)) {
      state.isOpen = isLidOff(battle, state)
      state.isNear = distanceBetween(waiter.position, position) < nearWaiter
      battle.quest.progressInStep = 1 - waiter.health / waiter.fullHealth
      return
    }
    winStep(moment)
    statuesOf(battle).objective = battle.quest.isComplete ? { ...state, waiter: null, isOpen: false } : sendWaiter(battle, position)
  },
  enemyPace: (battle, enemy) => (enemy === waitersOf(battle).waiter ? 0 : 1),
  enemyPush: (battle, enemy) => (enemy === waitersOf(battle).waiter && !statuesOf(battle).isHushed ? walkTheRound(enemy) : null),
  damageShare(battle, enemy) {
    const { waiter, isOpen, openings } = waitersOf(battle)
    if (enemy !== waiter) return 1
    return isOpen ? shareByOpening[Math.min(openings, shareByOpening.length) - 1] ?? 1 : shareThroughLid
  },
  targets(battle) {
    const { waiter } = waitersOf(battle)
    return waiter ? [{ position: waiter.position, kind: 'warden' }] : []
  },
  tally: (battle) => `${battle.quest.stepsDone} of ${battle.quest.stepsNeeded} waiters`,
  hint(battle, music) {
    const { isOpen, isNear } = waitersOf(battle)
    if (music === 'hush') return isNear ? 'Do not move. Your weapons strike' : 'Do not move'
    if (isOpen) return isNear ? 'The lid is off. Hit it now' : 'The lid is off. Get close'
    if (!isNear) return 'Find the waiter'
    return music === 'lastCall' ? 'Stop close beside it' : 'Stay near. The lid lifts in the silence'
  },
}
