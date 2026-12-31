import type { Cycle } from '../twists/phraseClock'

export const floodSteps = 4

const barsPerTide = 32

const turningFrom = 12
const highFrom = turningFrom + floodSteps
const fallingFrom = barsPerTide - floodSteps

export const tideCycle: Cycle = {
  bars: barsPerTide,
  phases: [
    { name: 'low', bar: 1, kind: 'quiet' },
    { name: 'turning', bar: turningFrom + 1, kind: 'build' },
    { name: 'high', bar: highFrom + 1, kind: 'drop' },
    { name: 'falling', bar: fallingFrom + 1, kind: 'hush' },
  ],
}

const barOfTide = (barsIn: number) => (barsIn < 0 ? 0 : barsIn % barsPerTide)

export const waterAt = (barsIn: number) => {
  const bar = barOfTide(barsIn)
  if (bar <= turningFrom) return 0
  if (bar < highFrom) return bar - turningFrom
  return bar < fallingFrom ? floodSteps : barsPerTide - 1 - bar
}

export const comingAt = (barsIn: number) => {
  const bar = barOfTide(barsIn)
  return bar >= turningFrom && bar < highFrom ? bar - turningFrom + 1 : 0
}

export const isTurningBar = (barsIn: number) => comingAt(barsIn) > 0
export const isRisingBar = (barsIn: number) => waterAt(barsIn) > waterAt(barsIn - 1)
export const isEbbStart = (barsIn: number) => barOfTide(barsIn) === fallingFrom
