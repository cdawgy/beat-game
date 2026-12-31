import { stepsPerBar } from '../rhythm'
import type { Cycle } from '../twists/phraseClock'

const roadCycle: Cycle = { bars: 32, phases: [{ name: 'walk', bar: 1, kind: 'quiet' }, { name: 'wind', bar: 17, kind: 'build' }, { name: 'drop', bar: 25, kind: 'drop' }] }
const bossCycle: Cycle = { bars: 16, phases: [{ name: 'walk', bar: 1, kind: 'quiet' }, { name: 'wind', bar: 9, kind: 'build' }, { name: 'drop', bar: 13, kind: 'drop' }] }

const rounding = 1e-6

export const cycleFor = (isInArena: boolean) => (isInArena ? bossCycle : roadCycle)

export const firesInBar = (cycle: Cycle, time: number) => {
  if (time < 0) return false
  const bar = Math.floor(time + rounding)
  const drop = cycle.phases.find(({ kind }) => kind === 'drop')!
  return bar % 2 === 1 || bar % cycle.bars >= drop.bar - 1
}

export const eachStep = (after: number | null, time: number, visit: (step: number) => void) => {
  const last = Math.floor(time * stepsPerBar + rounding)
  if (after === null || after > last + stepsPerBar) return last
  for (let step = Math.max(after + 1, last - stepsPerBar + 1); step <= last; step++) visit(step)
  return Math.max(after, last)
}
