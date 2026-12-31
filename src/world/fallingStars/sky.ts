import { circle } from '../strikeShapes'
import { stepsPerBar } from '../rhythm'
import { callHazard } from '../twists/hazards'
import type { TwistMoment } from '../twists/twist'
import { starRadius, type FallingStarsState } from './state'

const cueLeadBars = 0.05
const damageToPlayer = 18
const quietOpeningBars = 4
const barsBetweenStars = 2
const barsBetweenBossStars = 4
const barsInTrack = 72
const showers = [{ from: 8, to: 16 }, { from: 32, to: 40 }]

const isShower = (barsBegun: number) => showers.some(({ from, to }) => barsBegun % barsInTrack >= from && barsBegun % barsInTrack < to)

const isStarDue = ({ barsBegun }: FallingStarsState, { battle }: TwistMoment, bar: number) => {
  if (battle.stage === 'fightingBoss') return bar % barsBetweenBossStars === 0
  if (battle.stage !== 'travelling' || barsBegun < quietOpeningBars) return false
  return isShower(barsBegun) || barsBegun % barsBetweenStars === 0
}

export const callStars = (state: FallingStarsState, moment: TwistMoment) => {
  const { battle, player, from, to, events } = moment
  const bar = Math.floor(to + cueLeadBars)
  if (bar <= Math.floor(from + cueLeadBars)) return
  state.barsBegun += 1
  if (battle.outcome !== 'undecided' || !isStarDue(state, moment, bar)) return
  const callBar = Math.max(bar, (Math.floor(to * stepsPerBar) + 1) / stepsPerBar)
  callHazard(battle, [{ ...circle('slam', player.position, starRadius), mark: 'gold' }], callBar, damageToPlayer, { sound: 'drifter', events })
  state.stars.push(battle.strikes[battle.strikes.length - 1])
}
