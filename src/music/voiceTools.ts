import type { Sound } from './soundStage'

export const hall = { room: 0.2 }
export const pick = <T>(tune: T[], step: number) => tune[step % tune.length]
export const either = (count: number) => Math.floor(Math.random() * count)
export const around = (value: number, spread = 0.04) => value * (1 - spread + Math.random() * spread * 2)
export const fading = (seconds: number) => ({ attack: 0.002, decay: seconds, sustain: 0, release: 0.02, lasts: seconds })
export const pulsing = (pulsesPerBar: number) => ({ tremolosync: pulsesPerBar, tremolodepth: 0.9, tremoloskew: 0 })
export const rippling = (notes: number[], secondsApart: number, sound: Sound): Sound[] => notes.map((note, index) => ({ ...sound, note, wait: index * secondsApart }))
