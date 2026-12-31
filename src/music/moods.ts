import type { MusicState } from './layers'

type Mood = 'isFurious' | 'isMoving' | 'isFlowing'
type Threshold = { reads: (state: MusicState) => number; on: number; off: number }

const thresholds: Record<Mood, Threshold> = {
  isFurious: { reads: ({ aggression, intensity }) => Math.max(aggression, intensity * 0.8), on: 0.45, off: 0.28 },
  isMoving: { reads: ({ motion }) => motion, on: 0.5, off: 0.3 },
  isFlowing: { reads: ({ flow }) => flow, on: 0.5, off: 0.35 },
}

const needs: Record<string, [Mood, boolean]> = {
  fury: ['isFurious', true], calm: ['isFurious', false],
  moving: ['isMoving', true], still: ['isMoving', false],
  flow: ['isFlowing', true], noFlow: ['isFlowing', false],
}

export const createMoods = (state: MusicState) => {
  const moods: Record<Mood, boolean> = { isFurious: false, isMoving: false, isFlowing: false }
  let settledBar = -1
  let blooms = 0

  const settle = (bar: number) => {
    if (bar === settledBar) return
    settledBar = bar
    for (const mood of Object.keys(thresholds) as Mood[]) {
      const { reads, on, off } = thresholds[mood]
      moods[mood] = reads(state) > (moods[mood] ? off : on)
    }
  }

  return {
    allow(need: string | undefined, bar: number) {
      settle(bar)
      if (!need) return true
      if (state.mood) blooms = state.mood.blooms ?? 0
      if (need.startsWith('bloom')) return blooms >= Number(need.slice('bloom'.length))
      const [mood, wanted] = needs[need]
      return moods[mood] === wanted
    },
  }
}

export type Moods = ReturnType<typeof createMoods>
