import { stepsPerBar } from '../rhythm'
import type { TwistMoment } from './twist'

export const phraseKinds = ['quiet', 'build', 'drop', 'hush'] as const
export type PhraseKind = (typeof phraseKinds)[number]
export type ClockPhase = { name: string; bar: number; kind: PhraseKind }
export type Cycle = { bars: number; phases: ClockPhase[] }
export type TwistMood = { kind: PhraseKind; progress: number; barsLeft: number; next: PhraseKind; nextBars: number; blooms?: number }
export type ClockBeat = { at: number; bar: number; beat: number; phase: ClockPhase }

type Span = { phase: ClockPhase; from: number; until: number }
export type PhraseClock = { isForBoss: boolean; start: number | null; time: number; called: Span | null; bar: number; phase: ClockPhase | null; phaseFrom: number; progress: number }

const beatsPerBar = stepsPerBar / 4
const barsBetweenRealmStarts = 8
const barsOfNoticeForBoss = 0.16
const rounding = 1e-6

export const createClock = (): PhraseClock => ({ isForBoss: false, start: null, time: 0, called: null, bar: 0, phase: null, phaseFrom: 0, progress: 0 })

const barInCycle = ({ bars }: Cycle, time: number) => (time < 0 ? 0 : (Math.floor(time) % bars) + 1)
const beatInBar = (count: number) => (((count % beatsPerBar) + beatsPerBar) % beatsPerBar) + 1

const usualSpan = ({ bars, phases }: Cycle, time: number): Span => {
  const counted = Math.max(0, time)
  const cycleStart = Math.floor(counted / bars) * bars
  const index = phases.findLastIndex(({ bar }) => bar - 1 <= counted - cycleStart)
  const following = phases[index + 1]
  return { phase: phases[index], from: cycleStart + phases[index].bar - 1, until: cycleStart + (following ? following.bar - 1 : bars) }
}

const spanAt = ({ called }: PhraseClock, cycle: Cycle, time: number): Span => {
  if (called && time >= called.from && time < called.until) return called
  const span = usualSpan(cycle, time)
  return called && called.from > time && called.from < span.until ? { ...span, until: called.from } : span
}

const startingBar = ({ isForBoss }: PhraseClock, from: number) => {
  const every = isForBoss ? 1 : barsBetweenRealmStarts
  return Math.ceil((from + (isForBoss ? barsOfNoticeForBoss : 0)) / every - rounding) * every
}

export const callPhase = (clock: PhraseClock, name: string, kind: PhraseKind, barLinesAhead = 1, bars = 1) => {
  const from = Math.floor(clock.time) + barLinesAhead
  clock.called = { phase: { name, kind, bar: 0 }, from, until: from + bars }
}

export const waitClock = (clock: PhraseClock, bars: number) => {
  if (clock.start !== null) clock.start += bars
}

export const tickClock = (clock: PhraseClock, cycle: Cycle, { battle, from, to, events }: TwistMoment): { bars: ClockBeat[]; beats: ClockBeat[] } => {
  if (battle.stage === 'bossDefeated') {
    Object.assign(clock, { phase: null, progress: 0, called: null })
    battle.mood = null
    return { bars: [], beats: [] }
  }
  let walked = from
  if (battle.stage === 'fightingBoss' && !clock.isForBoss) {
    if (clock.start !== null) walked = Math.min(from, clock.start + clock.time)
    Object.assign(clock, createClock(), { isForBoss: true })
  }
  if (clock.start === null) {
    clock.start = startingBar(clock, from)
    clock.time = Math.min(walked - clock.start, -rounding)
  }
  const origin = Math.ceil(clock.start - rounding)
  clock.start = origin
  const before = clock.time
  clock.time = Math.max(before, to - origin)

  const beats: ClockBeat[] = []
  for (let count = Math.floor(before * beatsPerBar) + 1; count <= clock.time * beatsPerBar; count++) {
    const time = count / beatsPerBar
    beats.push({ at: origin + time, bar: barInCycle(cycle, time), beat: beatInBar(count), phase: spanAt(clock, cycle, time).phase })
  }

  const span = spanAt(clock, cycle, clock.time)
  const following = spanAt(clock, cycle, span.until)
  if (clock.phase?.name !== span.phase.name || clock.phaseFrom !== span.from) events.twist.push({ kind: 'phase', value: phraseKinds.indexOf(span.phase.kind) })
  clock.phase = span.phase
  clock.phaseFrom = span.from
  clock.bar = barInCycle(cycle, clock.time)
  clock.progress = Math.min(1, Math.max(0, (clock.time - span.from) / (span.until - span.from)))
  if (clock.called && clock.time >= clock.called.until) clock.called = null
  battle.mood = { kind: span.phase.kind, progress: clock.progress, barsLeft: span.until - clock.time, next: following.phase.kind, nextBars: following.until - following.from }

  return { bars: beats.filter(({ beat }) => beat === 1), beats }
}
