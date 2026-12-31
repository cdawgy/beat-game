import type { PhraseKind, TwistMood } from '../world/twists/phraseClock'
import { createHushChord } from './hushChord'
import { roles, type Role } from './layers'
import type { Strip } from './strips'
import type { Track } from './trackList'

const lookaheadSeconds = 0.2
const leadSeconds = 0.02
const snapSeconds = 0.006
const quietDrums = 0.4
const closedSweep = 300
const drumRoles: Role[] = ['drums', 'tops']

const levelOf = (kind: PhraseKind, role: Role) => (kind === 'hush' ? 0 : kind === 'quiet' && drumRoles.includes(role) ? quietDrums : 1)

export const createPhaseMix = (audio: BaseAudioContext, strips: Record<Role, Strip>, sweep: AudioParam, chordFader: AudioParam) => {
  const chord = createHushChord(audio, chordFader)
  const openSweep = audio.sampleRate / 2
  let isAtRest = true

  const moveTo = (kind: PhraseKind, progress: number, time: number) => {
    for (const role of roles) strips[role].phaseLevel.setTargetAtTime(levelOf(kind, role), time, snapSeconds)
    sweep.setTargetAtTime(kind === 'build' ? closedSweep * (openSweep / closedSweep) ** progress : openSweep, time, snapSeconds)
  }

  return {
    follow(mood: TwistMood | null, barsPerSecond: number, track: Track) {
      if (!mood && isAtRest) return
      isAtRest = !mood
      const now = audio.currentTime
      const secondsLeft = mood ? mood.barsLeft / barsPerSecond : 0
      const isTurning = mood !== null && mood.next !== mood.kind && secondsLeft <= lookaheadSeconds
      const turnsAt = now + Math.max(0, secondsLeft - leadSeconds)
      for (const parameter of [sweep, ...roles.map((role) => strips[role].phaseLevel)]) parameter.cancelScheduledValues(now)
      if (isTurning) moveTo(mood.next, 0, turnsAt)
      else moveTo(mood?.kind ?? 'drop', mood?.progress ?? 0, now)

      if (isTurning && mood.next === 'hush') chord.hold(track, turnsAt, mood.nextBars / barsPerSecond)
      else if (isTurning && mood.kind === 'hush') chord.release(turnsAt)
      else if (mood?.kind === 'hush') chord.hold(track, now, secondsLeft)
      else chord.release(now)
    },
  }
}
