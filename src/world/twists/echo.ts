import { echoTheBoss } from '../echo/bossEcho'
import { burstTouchedEchoes, createEchoes, firstDelayBars, moveEchoes, strikeFromEchoes } from '../echo/echoes'
import { createRecording, record } from '../echo/recording'
import type { EchoState } from '../echo/state'
import { placeStones, wakeStones } from '../echo/stones'
import { distanceBetween } from '../maths'
import type { Battle } from '../state'
import { isQuestOpen } from './questOpen'
import type { Twist } from './twist'

const stateOf = ({ twist }: Battle) => (twist?.kind === 'echo' ? twist : null)

const hintOf = (state: EchoState) => {
  if (state.pairs.some(({ isFilling }) => isFilling)) return 'Stay there. The stones are waking'
  if (state.pairs.some(({ leadSide, barsStood }) => leadSide !== null && barsStood > 0)) return 'Now walk to the other stone and wait there'
  if (state.pairs.some(({ leadSide }) => leadSide !== null)) return state.isOnStone ? 'Wait here. Your echo is on its way' : 'Stand on the other stone before your echo comes'
  if (state.isOnStone) return 'Stay on this stone for 3 bars'
  return `Wait on one stone, then walk to the other. Your echo follows ${firstDelayBars} bars behind`
}

export const echo: Twist = {
  begin: (_, map) => ({
    kind: 'echo', realmStart: null, recording: createRecording(), echoes: createEchoes(), pairs: placeStones(map),
    bossCalls: [], heardBossBar: -Infinity, isOnStone: false, isEchoOnStone: false, hasBurstByCell: false,
  }),
  advance(moment) {
    const state = stateOf(moment.battle)
    if (!state) return
    state.realmStart ??= Math.ceil(moment.from)
    record(state.recording, moment.player, moment.to - state.realmStart)
    moveEchoes(state, moment)
    wakeStones(state, moment)
    burstTouchedEchoes(state, moment)
    strikeFromEchoes(state, moment)
    echoTheBoss(state, moment)
  },
  opensCell: (battle) => stateOf(battle)?.hasBurstByCell ?? false,
  targets(battle, player) {
    const pairs = stateOf(battle)?.pairs ?? []
    return pairs
      .filter((_, index) => !battle.quest.landmarksDone[index])
      .map(({ stones: [first, second], leadSide }) => {
        const nearer = distanceBetween(player, first) < distanceBetween(player, second) ? first : second
        return { position: leadSide === null ? nearer : leadSide ? first : second, kind: 'landmark' as const }
      })
  },
  tally: (battle) => `${battle.quest.stepsDone} of ${battle.quest.stepsNeeded} pairs woken`,
  hint(battle) {
    const state = stateOf(battle)
    return state && isQuestOpen(battle) ? hintOf(state) : ''
  },
  waitOut(battle, bars) {
    const state = stateOf(battle)
    if (!state) return
    if (state.realmStart !== null) state.realmStart += bars
    state.heardBossBar += bars
    for (const pair of state.pairs) pair.leadUntil += bars
    for (const echo of state.echoes) {
      echo.returnsAt += bars
      if (echo.fadeFrom !== null) echo.fadeFrom += bars
    }
    for (const call of state.bossCalls) call.callBar += bars
  },
}
