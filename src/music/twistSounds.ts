import type { Sound } from './soundStage'
import { fading, hall } from './voiceTools'

const twistSounds = {
  tideBell: (): Sound[] => [
    { s: 'tubularBells', note: 57, gain: 1.1, ...fading(2), ...hall },
    { s: 'handChimes', note: 45, gain: 0.8, ...fading(1.4), ...hall },
    { s: 'timpani', note: 45, gain: 0.7, ...fading(0.8) },
  ],
  tideSurge: (): Sound[] => [
    { s: 'brown', cutoff: 900, gain: 0.9, ...fading(1.6), attack: 0.5 },
    { s: 'cymbalSwell', gain: 0.45, release: 0.2, lasts: 1.2 },
    { s: 'cellosLong', note: 45, gain: 0.6, ...fading(1.4), ...hall },
  ],
  tideEbb: (): Sound[] => [
    { s: 'handChimes', note: 76, gain: 0.7, ...fading(1.4), ...hall },
    { s: 'harp', note: 69, wait: 0.2, gain: 0.8, ...fading(1.2), ...hall },
    { s: 'brown', cutoff: 600, gain: 0.6, ...fading(1.8), attack: 0.3 },
  ],
  tideChime: (): Sound[] => [
    { s: 'tubularBells', note: 69, gain: 0.8, ...fading(1.2), ...hall },
    { s: 'glockenspiel', note: 76, gain: 0.45, ...fading(0.8), ...hall },
  ],
}

export type TwistSound = keyof typeof twistSounds

export const isTwistSound = (voice: string): voice is TwistSound => voice in twistSounds

export const soundsOfTwist = (voice: TwistSound) => twistSounds[voice]()
