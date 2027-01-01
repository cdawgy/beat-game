import { mapOf } from '../../../mapOf'
import { distanceBetween, type Point } from '../../../maths'
import type { Battle } from '../../../state'
import { chooseHall } from '../halls'
import { statuesOf } from '../state'
import { landmarkAt, type Objective } from './objective'
import { winStep } from './winStep'

export const lanternLight = 11

const crownsPerStep = [1, 1, 2]
const middleOfTheLight = [{ x: 0, z: 0 }, { x: 5, z: 0 }, { x: -5, z: 0 }, { x: 0, z: 5 }, { x: 0, z: -5 }]

export type CrownsState = { kind: 'crowns'; lantern: Point | null; crowns: number; stepCrowns: number; isInLight: boolean; hasJustMissed: boolean }

export const crownsOf = (battle: Battle) => statuesOf(battle).objective as CrownsState

const allCrowns = crownsPerStep.reduce((sum, count) => sum + count, 0)
const hangLantern = (battle: Battle, player: Point) => chooseHall(mapOf(battle), player, middleOfTheLight)

export const crowns: Objective = {
  begin: (battle, { position }) => ({ kind: 'crowns', lantern: hangLantern(battle, position), crowns: 0, stepCrowns: 0, isInLight: false, hasJustMissed: false }),
  advance({ battle, player }) {
    const state = crownsOf(battle)
    state.isInLight = Boolean(state.lantern) && distanceBetween(player.position, state.lantern!) < lanternLight
    if (state.isInLight) state.hasJustMissed = false
  },
  afterHush(moment) {
    const { battle, player } = moment
    const state = crownsOf(battle)
    const isUnderTheCrown = Boolean(state.lantern) && distanceBetween(player.position, state.lantern!) < lanternLight
    state.hasJustMissed = !isUnderTheCrown
    if (!isUnderTheCrown) return
    state.crowns += 1
    state.stepCrowns += 1
    moment.events.twist.push({ kind: 'crown', position: { ...player.position } })
    const needed = crownsPerStep[battle.quest.stepsDone]
    battle.quest.progressInStep = state.stepCrowns / needed
    if (state.stepCrowns < needed) return
    state.stepCrowns = 0
    winStep(moment)
  },
  atNextSong({ battle, player }) {
    crownsOf(battle).lantern = battle.quest.isComplete ? null : hangLantern(battle, player.position)
  },
  targets: (battle) => landmarkAt(crownsOf(battle).lantern),
  tally: (battle) => `${crownsOf(battle).crowns} of ${allCrowns} crowns`,
  hint(battle, music) {
    const { isInLight, hasJustMissed } = crownsOf(battle)
    if (music === 'hush') return isInLight ? 'Do not move. Here comes the crown' : 'Do not move'
    if (!isInLight && music === 'lastCall') return 'Hurry into the light'
    if (!isInLight) return hasJustMissed ? 'Missed it. Follow the lantern' : 'Walk into the lantern light'
    return music === 'lastCall' ? 'Get ready to stand still' : 'Stay. It drops when the music stops'
  },
}
