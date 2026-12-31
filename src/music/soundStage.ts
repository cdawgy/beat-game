import { superdough, type SoundValue } from '@strudel/web'
import { stepsPerBar } from '../world/rhythm'
import { roomSize } from './layers'
import type { Mixer } from './mixer'
import { swungBar } from './swing'
import { firstTrack, transpositionFor, type Track } from './trackList'

export type Sound = SoundValue & { lasts?: number; wait?: number }
export type SoundStage = ReturnType<typeof createSoundStage>
export type Surroundings = {
  audio: AudioContext
  mixer: Mixer
  barPosition: () => number
  barsPerSecond: () => number
  swing?: () => number
  trackPlaying?: () => Track
}

const earliestSeconds = 0.012
const usualLength = 0.3
const mostImpactVoices = 20

export const createSoundStage = ({ audio, barPosition, barsPerSecond, swing = () => 0, trackPlaying = () => firstTrack }: Surroundings) => {
  let impactsEnd: number[] = []

  const soon = () => audio.currentTime + earliestSeconds
  const timeOfBar = (bar: number) => Math.max(soon(), audio.currentTime + (swungBar(bar, swing()) - barPosition()) / barsPerSecond())
  const inKey = (sound: SoundValue) => (typeof sound.note === 'number' ? { ...sound, note: sound.note + transpositionFor(trackPlaying()) } : sound)
  const play = (orbit: number, sounds: Sound[], time: number) =>
    sounds.forEach(({ lasts = usualLength, wait = 0, ...sound }) => void superdough({ ...inKey(sound), orbit, roomsize: roomSize }, time + wait, lasts, barsPerSecond()))

  return {
    trackPlaying,
    soon,
    timeOfBar,
    play,
    secondsOfSteps: (steps: number) => steps / stepsPerBar / barsPerSecond(),
    currentStep: () => Math.floor(barPosition() * stepsPerBar),
    secondsIntoStep: () => ((barPosition() * stepsPerBar) % 1) / stepsPerBar / barsPerSecond(),
    nextStepTime: () => timeOfBar(Math.ceil((barPosition() + earliestSeconds * barsPerSecond()) * stepsPerBar) / stepsPerBar),
    hasRoomForImpact(voices: number) {
      impactsEnd = impactsEnd.filter((end) => end > audio.currentTime)
      return impactsEnd.length + voices <= mostImpactVoices
    },
    playImpact(orbit: number, sounds: Sound[], time: number) {
      sounds.forEach(({ lasts = usualLength }) => impactsEnd.push(time + lasts))
      play(orbit, sounds, time)
    },
  }
}
