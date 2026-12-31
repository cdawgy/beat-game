import { isWeapon, weaponStats } from '../arsenal'
import { enemiesInCircle, strike } from '../combat'
import { heroOf } from '../heroes'
import { distanceBetween, type Point } from '../maths'
import type { TwistMoment } from '../twists/twist'
import { hasStayedPut, poseAt } from './recording'
import type { Echo, EchoState } from './state'

export const firstDelayBars = 8
const secondDelayBars = 16
const barsBetweenSeconds = 32
const barsWithSecond = 16
const barsToFadeIn = 1
const barsGone = 4
const nearestSolid = 2
const stillBars = 8
const stillReach = 1.5
const touchReach = 1.2
const biteDamage = 6
const biteShotSeconds = 1
const strikeReach = 4
const shareOfFirstWeapon = 1 / 3
const strikeShove = 6
const beatsPerBar = 4
const cueLeadBars = 0.05
const stepsPerBar = 16
const cellReach = 12

const createEcho = (delayBars: number): Echo => ({ delayBars, x: 0, z: 0, facing: 0, isPresent: false, isSolid: false, fadeFrom: null, returnsAt: 0 })

export const createEchoes = () => [createEcho(firstDelayBars), createEcho(secondDelayBars)]

const isWanted = ({ delayBars }: Echo, sinceStart: number) =>
  delayBars === firstDelayBars || (sinceStart >= barsBetweenSeconds && sinceStart % barsBetweenSeconds < barsWithSecond)

const withdraw = (echo: Echo) => Object.assign(echo, { isPresent: false, isSolid: false, fadeFrom: null })

const callItsReturn = (echo: Echo, { to, events }: TwistMoment) => {
  const step = Math.ceil((to + cueLeadBars) * stepsPerBar)
  echo.fadeFrom = step / stepsPerBar
  events.cues.push(
    { voice: 'shooterCall', bar: echo.fadeFrom, step: step % stepsPerBar },
    { voice: 'shooterAnswer', bar: echo.fadeFrom + barsToFadeIn, step: step % stepsPerBar },
  )
}

export const moveEchoes = (state: EchoState, moment: TwistMoment) => {
  const { player, to } = moment
  const sinceStart = to - state.realmStart!
  const isStill = hasStayedPut(state.recording, player.position, stillBars, stillReach)
  for (const echo of state.echoes) {
    if (!isWanted(echo, sinceStart) || to < echo.returnsAt || !poseAt(state.recording, sinceStart - echo.delayBars, echo)) {
      withdraw(echo)
      continue
    }
    echo.isPresent = true
    if (isStill) Object.assign(echo, { isSolid: false, fadeFrom: null })
    else if (echo.fadeFrom === null) callItsReturn(echo, moment)
    else if (!echo.isSolid) echo.isSolid = to >= echo.fadeFrom + barsToFadeIn && distanceBetween(echo, player.position) >= nearestSolid
  }
}

const firstWeapon = ({ battle }: TwistMoment) => battle.itemsSeen.filter(isWeapon).find((id) => battle.loadout[id]) ?? heroOf(battle).startsWith

export const strikeFromEchoes = (state: EchoState, moment: TwistMoment) => {
  const { battle, from, to, events } = moment
  if (Math.floor(to * beatsPerBar) <= Math.floor(from * beatsPerBar)) return
  const damage = weaponStats(firstWeapon(moment), battle.loadout, battle.evolved).damage * shareOfFirstWeapon
  for (const echo of state.echoes) {
    if (!echo.isSolid) continue
    const position: Point = { x: echo.x, z: echo.z }
    for (const enemy of enemiesInCircle(battle, position, strikeReach)) strike(battle, enemy, position, damage, strikeShove, events)
    events.twist.push({ kind: 'echoStrike', position, value: strikeReach })
  }
}

export const burstTouchedEchoes = (state: EchoState, { battle, player, to, events }: TwistMoment) => {
  if (battle.outcome !== 'undecided' || state.pairs.some(({ isFilling }) => isFilling)) return
  for (const echo of state.echoes) {
    if (!echo.isSolid || distanceBetween(echo, player.position) > touchReach) continue
    const position: Point = { x: echo.x, z: echo.z }
    withdraw(echo)
    echo.returnsAt = to + barsGone
    battle.enemyShots.push({ position: { ...player.position }, heading: { x: 0, z: 0 }, damage: biteDamage, secondsLeft: biteShotSeconds })
    events.twist.push({ kind: 'echoBurst', position })
    if (battle.captive && distanceBetween(position, battle.captive.cell.wall) <= cellReach) state.hasBurstByCell = true
  }
}
