import { mapOf } from '../../../mapOf'
import { distanceBetween, shuffle, type Point } from '../../../maths'
import type { Battle } from '../../../state'
import type { TwistMoment } from '../../twist'
import { chooseHall, isOpenAt } from '../halls'
import { statuesOf } from '../state'
import { landmarkAt, type Objective } from './objective'
import { winStep } from './winStep'

const keyCount = 5
const ringOfKeys = 7
export const keyRadius = 1.9
const earshot = 16
const glowBars = 0.2
const spotsAround = 10
const notesPerStep = [3, 4, 5]
const beat = 0.25
const notesInTheDance = [0, 1, 2].map((note) => note * 2 * beat)
const notesInTheHush: Record<number, number[]> = { 3: [1, 2, 3], 4: [0, 1, 2, 3], 5: [0, 1, 2, 2.5, 3] }

export type QueensKey = { position: Point; isGlowing: boolean; isPlayed: boolean }
export type LastSongState = {
  kind: 'lastSong'; place: Point; keys: QueensKey[]; tune: number[]; notes: number; playsAt: number[]; notesPlayed: number
  isKnown: boolean; isGuided: boolean; answered: number; underfoot: number; isNear: boolean; lesson: 'none' | 'wrongKey' | 'tooFar'
}

export const lastSongOf = (battle: Battle) => statuesOf(battle).objective as LastSongState

const onRing = ({ x, z }: Point, turn: number): Point => ({ x: x + Math.sin(turn * Math.PI * 2) * ringOfKeys, z: z + Math.cos(turn * Math.PI * 2) * ringOfKeys })
const ringSpots = Array.from({ length: spotsAround }, (_, index) => onRing({ x: 0, z: 0 }, index / spotsAround))

const layKeys = (battle: Battle, place: Point): QueensKey[] => {
  const map = mapOf(battle)
  const ringFrom = (start: number) => Array.from({ length: keyCount }, (_, index) => onRing(place, start + index / keyCount))
  const blockedIn = (ring: Point[]) => ring.filter((point) => !isOpenAt(map, point)).length
  const rings = Array.from({ length: spotsAround }, (_, turn) => ringFrom(0.5 + turn / (spotsAround * keyCount))).sort((a, b) => blockedIn(a) - blockedIn(b))
  return rings[0].map((position) => ({ position, isGlowing: false, isPlayed: false }))
}

const openKeysFirst = (battle: Battle, keys: QueensKey[]) => {
  const map = mapOf(battle)
  const open = keys.flatMap(({ position }, index) => (isOpenAt(map, position) ? [index] : []))
  const order = shuffle(open)
  return Array.from({ length: keyCount }, (_, note) => order[note % order.length])
}

const play = (state: LastSongState, from: number, offsets: number[]) => {
  Object.assign(state, { playsAt: offsets.map((offset) => from + offset), notesPlayed: 0, isKnown: false, answered: 0, lesson: 'none' })
  state.keys.forEach((key) => (key.isPlayed = false))
}

const soundTheTune = ({ to, events }: TwistMoment, state: LastSongState) => {
  while (state.notesPlayed < state.playsAt.length && to >= state.playsAt[state.notesPlayed]) {
    events.drumBeats.push({ kind: 'called', order: state.notesPlayed })
    state.notesPlayed += 1
  }
  const last = state.playsAt[state.notesPlayed - 1] ?? -Infinity
  const isSounding = to < last + glowBars
  state.keys.forEach((key, index) => (key.isGlowing = isSounding && state.tune[state.notesPlayed - 1] === index))
  if (!state.playsAt.length || state.notesPlayed < state.playsAt.length || isSounding) return
  state.playsAt = []
  state.isKnown = true
}

const stepOnKey = (moment: TwistMoment, state: LastSongState, key: number) => {
  const { events } = moment
  if (state.keys[key].isPlayed) return
  if (key !== state.tune[state.answered]) {
    events.drumBeats.push({ kind: 'missed', order: 0 })
    events.twist.push({ kind: 'wrongKey', position: state.keys[key].position })
    Object.assign(state, { answered: 0, isGuided: true, lesson: 'wrongKey' })
    state.keys.forEach((each) => (each.isPlayed = false))
    return
  }
  events.drumBeats.push({ kind: 'struck', order: state.answered })
  events.twist.push({ kind: 'keyPlayed', position: state.keys[key].position })
  state.keys[key].isPlayed = true
  state.answered += 1
  state.lesson = 'none'
  moment.battle.quest.progressInStep = state.answered / state.notes
  if (state.answered < state.notes) return
  winStep(moment)
  Object.assign(state, { notes: notesPerStep[moment.battle.quest.stepsDone] ?? state.notes, isKnown: false, isGuided: false, answered: 0 })
}

export const nextKey = ({ isKnown, isGuided, tune, answered }: LastSongState) => (isKnown && isGuided ? tune[answered] : -1)

export const lastSong: Objective = {
  begin(battle, { position }) {
    const place = chooseHall(mapOf(battle), position, ringSpots)
    const keys = layKeys(battle, place)
    return { kind: 'lastSong', place, keys, tune: openKeysFirst(battle, keys), notes: notesPerStep[0], playsAt: [], notesPlayed: 0, isKnown: false, isGuided: true, answered: 0, underfoot: -1, isNear: false, lesson: 'none' }
  },
  atHush({ battle }, at) {
    const state = lastSongOf(battle)
    if (battle.quest.isComplete) return
    if (!state.isNear) return void (state.lesson = 'tooFar')
    play(state, at, notesInTheHush[state.notes].map((note) => note * beat))
  },
  advance(moment) {
    const { battle, player: { position }, to } = moment
    const state = lastSongOf(battle)
    if (battle.quest.isComplete) return
    state.isNear = distanceBetween(position, state.place) < earshot
    const isFirstVisit = battle.quest.stepsDone === 0 && !state.isKnown && !state.playsAt.length && state.isNear && !statuesOf(battle).isHushed
    if (isFirstVisit) play(state, Math.ceil(to / beat + 1) * beat, notesInTheDance)
    soundTheTune(moment, state)
    const key = state.keys.findIndex((each) => distanceBetween(each.position, position) < keyRadius)
    const hasStepped = key >= 0 && key !== state.underfoot
    state.underfoot = key
    if (hasStepped && state.isKnown && !statuesOf(battle).isHushed) stepOnKey(moment, state, key)
  },
  waitOut(battle, bars) {
    const state = lastSongOf(battle)
    state.playsAt = state.playsAt.map((at) => at + bars)
  },
  targets: (battle) => landmarkAt(lastSongOf(battle).place),
  tally(battle) {
    const { answered, notes } = lastSongOf(battle)
    return `${answered} of ${notes} notes`
  },
  hint(battle, music) {
    const { isKnown, isNear, isGuided, playsAt, lesson } = lastSongOf(battle)
    if (music === 'hush') return playsAt.length ? 'Do not move. Watch the keys' : 'Do not move'
    if (!isNear) return lesson === 'tooFar' ? 'Too far to hear. Go to the keys' : "Go to the Queen's keys"
    if (playsAt.length) return 'Watch the keys light up'
    if (!isKnown) return 'She plays again in the silence'
    if (lesson === 'wrongKey') return 'Wrong key. Begin again'
    return isGuided ? 'Step on the key that shines' : 'Step on the keys in her order'
  },
}
