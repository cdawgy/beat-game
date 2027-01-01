import { mapOf } from '../../../mapOf'
import { distanceBetween, type Point } from '../../../maths'
import type { Battle } from '../../../state'
import { chooseHall, isOpenAt } from '../halls'
import { statuesOf } from '../state'
import { landmarkAt, type Objective } from './objective'
import { winStep } from './winStep'

const fewestGuests = 3
const ringOfGuests = 6.5
const touchReach = 1.7
const sightOfGuests = 17
const placesToTry = 10
const turnPerBeat = Math.PI / 8

export type Guest = { angle: number; position: Point; hasLeft: boolean }
export type ImpostorState = { kind: 'impostor'; place: Point; guests: Guest[]; impostor: number; isRevealed: boolean; isMarked: boolean; isNear: boolean; lesson: 'none' | 'wrongGuest' | 'tooFar' }

export const impostorOf = (battle: Battle) => statuesOf(battle).objective as ImpostorState

const onRing = ({ x, z }: Point, angle: number): Point => ({ x: x + Math.sin(angle) * ringOfGuests, z: z + Math.cos(angle) * ringOfGuests })
const ringSpots = Array.from({ length: placesToTry }, (_, index) => onRing({ x: 0, z: 0 }, (index / placesToTry) * Math.PI * 2))

const gatherGuests = (battle: Battle, player: Point): ImpostorState => {
  const place = chooseHall(mapOf(battle), player, ringSpots)
  const count = fewestGuests + battle.quest.stepsDone
  const guests = Array.from({ length: count }, (_, index) => {
    const angle = (index / count) * Math.PI * 2
    return { angle, position: onRing(place, angle), hasLeft: false }
  })
  return { kind: 'impostor', place, guests, impostor: 0, isRevealed: false, isMarked: battle.quest.stepsDone === 0, isNear: false, lesson: 'none' }
}

const turnTheRing = (battle: Battle, { guests, place }: ImpostorState) => {
  const map = mapOf(battle)
  for (let tries = 0; tries < placesToTry * 2; tries++) {
    for (const guest of guests) {
      guest.angle += turnPerBeat
      guest.position = onRing(place, guest.angle)
    }
    if (guests.every(({ position, hasLeft }) => hasLeft || isOpenAt(map, position))) return
  }
}

const pickImpostor = ({ guests }: ImpostorState) => {
  const present = guests.flatMap(({ hasLeft }, index) => (hasLeft ? [] : [index]))
  return present[Math.floor(Math.random() * present.length)]
}

const startDancingAgain = (state: ImpostorState) => {
  state.isRevealed = false
  state.guests.forEach((guest) => (guest.hasLeft = false))
}

export const impostor: Objective = {
  begin: (battle, { position }) => gatherGuests(battle, position),
  atHush({ battle, player }) {
    const state = impostorOf(battle)
    if (battle.quest.isComplete) return
    startDancingAgain(state)
    turnTheRing(battle, state)
    state.impostor = pickImpostor(state)
    state.isRevealed = distanceBetween(player.position, state.place) < sightOfGuests
    state.lesson = state.isRevealed ? 'none' : 'tooFar'
  },
  advance(moment) {
    const { battle, player: { position }, events } = moment
    const state = impostorOf(battle)
    if (battle.quest.isComplete) return
    state.isNear = distanceBetween(position, state.place) < sightOfGuests
    if (!state.isRevealed || statuesOf(battle).isHushed) return
    const touched = state.guests.findIndex((guest) => !guest.hasLeft && distanceBetween(guest.position, position) < touchReach)
    if (touched < 0) return
    const { position: at } = state.guests[touched]
    if (touched !== state.impostor) {
      Object.assign(state, { isRevealed: false, lesson: 'wrongGuest' })
      state.guests[touched].hasLeft = true
      events.twist.push({ kind: 'wrongGuest', position: at })
      events.drumBeats.push({ kind: 'missed', order: 0 })
      return
    }
    events.twist.push({ kind: 'unmasked', position: at })
    winStep(moment)
    if (!battle.quest.isComplete) statuesOf(battle).objective = gatherGuests(battle, position)
  },
  targets: (battle) => landmarkAt(impostorOf(battle).place),
  tally: (battle) => `${battle.quest.stepsDone} of ${battle.quest.stepsNeeded} caught`,
  hint(battle, music) {
    const { isRevealed, isNear, lesson } = impostorOf(battle)
    if (music === 'hush') return isRevealed ? 'Do not move. Who still dances?' : 'Do not move'
    if (isRevealed) return 'Now touch the one who moved'
    if (!isNear) return lesson === 'tooFar' ? 'Too far to see. Go to the guests' : 'Go to the masked guests'
    return lesson === 'wrongGuest' ? 'Wrong guest. Watch again' : 'Stay and watch for the silence'
  },
}
