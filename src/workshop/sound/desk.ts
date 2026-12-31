import { initAudio, initStrudel } from '@strudel/web'
import { buildRooms, createMixer, type Mixer } from '../../music/mixer'
import { loadSampleLibrary } from '../../music/sampleLibrary'
import { firstTrack, type Track } from '../../music/trackList'
import type { SoundDefinition, SoundEffects } from './soundList'

export type Desk = { audio: AudioContext; mixer: Mixer; barPosition: () => number; barsPerSecond: () => number; trackPlaying: () => Track }

const beatsPerMinute = 132
const barsPerSecond = () => beatsPerMinute / 240
const pumpMilliseconds = 20
const usualTrack = firstTrack

let track = usualTrack

const openDesk = async (): Promise<Desk> => {
  const audio = new AudioContext()
  await initStrudel({ audioContext: audio })
  await audio.resume()
  await Promise.all([initAudio({ maxPolyphony: 64 }), loadSampleLibrary(audio)])
  const mixer = createMixer(audio)
  await buildRooms(audio)
  return { audio, mixer, barsPerSecond, barPosition: () => audio.currentTime * barsPerSecond(), trackPlaying: () => track }
}

let opening: Promise<Desk> | undefined
let effects: SoundEffects | undefined
let createEffects: ((desk: Desk) => SoundEffects) | undefined

export const playOnDesk = async (create: (desk: Desk) => SoundEffects, definition: SoundDefinition) => {
  opening ??= openDesk().catch((error) => {
    opening = undefined
    throw error
  })
  const desk = await opening
  await desk.audio.resume()
  if (createEffects !== create) {
    createEffects = create
    effects = create(desk)
  }
  track = definition.track ?? usualTrack
  definition.play(effects!, desk)
  effects!.advance()
}

setInterval(() => effects?.advance(), pumpMilliseconds)
