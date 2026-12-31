import { currentRealm } from '../../progress'
import type { Battle } from '../../state'
import type { ClockPhase, Cycle, PhraseClock } from '../phraseClock'
import { rulesOfBoss } from './bossRules'
import { rulesOfRealm } from './realmRules'

const phase = (name: string, bar: number, kind: ClockPhase['kind']): ClockPhase => ({ name, bar, kind })

const realmSong = (battle: Battle): Cycle => {
  const { songBars, lanternBar, lastCallBar } = rulesOfRealm(currentRealm(battle))
  return { bars: songBars, phases: [phase('dance', 1, 'drop'), phase('crown', lanternBar, 'drop'), phase('lastCall', lastCallBar, 'quiet'), phase('hush', songBars, 'hush')] }
}

const bossSong = (battle: Battle): Cycle => {
  const { songBars, lastCallBar } = rulesOfBoss(currentRealm(battle).boss)
  const stop = lastCallBar === null ? [] : [phase('lastCall', lastCallBar, 'quiet'), phase('hush', songBars, 'hush')]
  return { bars: songBars, phases: [phase('dance', 1, 'drop'), ...stop] }
}

export const songOf = (battle: Battle): Cycle => (battle.stage === 'fightingBoss' ? bossSong(battle) : realmSong(battle))

const isHushTime = ({ called }: PhraseClock, { bars, phases }: Cycle, time: number) => {
  if (time < 0) return false
  if (called && time >= called.from && time < called.until) return called.phase.kind === 'hush'
  const bar = Math.floor(time % bars) + 1
  return phases.findLast((each) => each.bar <= bar)?.kind === 'hush'
}

export const isBellAt = (battle: Battle, { called }: PhraseClock, time: number) => {
  const { bars, phases } = songOf(battle)
  const bar = (time % bars) + 1
  return phases.findLast((each) => each.bar <= bar)?.kind === 'quiet' || (called?.from === time + 1 && called.phase.kind === 'hush')
}

export const isHushNear = (battle: Battle, clock: PhraseClock, callBar: number) => {
  if (clock.start === null) return false
  const song = songOf(battle)
  const time = callBar - clock.start
  return isHushTime(clock, song, time) || isHushTime(clock, song, time + 1)
}
