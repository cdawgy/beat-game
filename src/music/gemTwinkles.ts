import { combatOrbits } from './layers'
import type { Sound, SoundStage } from './soundStage'

const pentatonicClimb = [76, 79, 81, 84, 86, 88, 91, 93, 96, 98, 100]
const secondsBeforeStreakEnds = 1.4
const stepsBetweenTwinkles = 0.5
const comfortableBacklogSeconds = 0.45
const longStreak = 6
const richGem = 8
const treasureGem = 30

const noteOfStreak = (streak: number) => {
  const turnaround = pentatonicClimb.length * 2 - 2
  const position = streak % turnaround
  return pentatonicClimb[position < pentatonicClimb.length ? position : turnaround - position]
}

const twinkle = (note: number, value: number, volume: number): Sound[] => [
  { s: 'glockenspiel', note, lpf: 7500, release: 0.25, lasts: 0.3, gain: 0.52 * volume, room: 0.25, pan: 0.35 + Math.random() * 0.3 },
  ...(value >= richGem ? [{ s: 'handChimes', note: note - 12, release: 0.25, lasts: 0.3, gain: 0.5 * volume } as Sound] : []),
  ...(value >= treasureGem ? [{ s: 'triangle', n: 1, release: 0.15, lasts: 0.2, lpf: 8000, gain: 0.2 * volume } as Sound] : []),
]

export const createGemTwinkles = (stage: SoundStage) => {
  let streak = -1
  let lastTwinkle = 0

  return {
    playGems(values: number[]) {
      const spacing = stage.secondsOfSteps(stepsBetweenTwinkles)
      for (const value of values) {
        const now = stage.soon()
        streak = now - lastTwinkle > secondsBeforeStreakEnds ? 0 : streak + 1
        const isCrowded = lastTwinkle - now > comfortableBacklogSeconds
        if (isCrowded && value < treasureGem) continue
        const time = Math.max(stage.nextStepTime(), lastTwinkle + spacing)
        lastTwinkle = time
        stage.play(combatOrbits.impacts, twinkle(noteOfStreak(streak), value, streak > longStreak ? 0.6 : 1), time)
      }
    },
  }
}
