import { livingBosses } from '../../creatures'
import { dropShrineGold } from '../../gold'
import { currentRealm } from '../../progress'
import { finishStep } from '../../quests/questStep'
import type { TwistMoment } from '../twist'
import { neededSongs, rulesOfRealm } from './realmRules'
import { fullSackPays, leastLoad, sackSize } from './sack'
import type { ContrabandState, Lamp } from './state'

const songsForGold = 10
const fireSharePerSong = 0.006

const fireAtBoss = ({ battle, events }: TwistMoment, lamp: Lamp, songs: number) => {
  const boss = livingBosses(battle)[0]
  if (!boss) return
  const damage = boss.fullHealth * fireSharePerSong * songs
  boss.health -= damage
  boss.secondsFlashing = 0.3
  events.hits.push({ position: { ...boss.position }, damage, isCritical: true })
  events.twist.push({ kind: 'fired', position: { ...lamp.position }, value: songs })
}

const countTowardQuest = (moment: TwistMoment, state: ContrabandState, songs: number) => {
  const { battle } = moment
  if (battle.quest.isComplete) return
  const rules = rulesOfRealm(currentRealm(battle))
  state.stepDelivered += songs
  while (!battle.quest.isComplete && state.stepDelivered >= neededSongs(rules, battle.quest.stepsDone)) {
    state.stepDelivered -= neededSongs(rules, battle.quest.stepsDone)
    finishStep(moment, null)
  }
  if (battle.quest.isComplete) Object.assign(state, { songs: [], lamps: [], stepDelivered: 0, owed: 0, isDared: false })
}

export const deliver = (moment: TwistMoment, state: ContrabandState, lamp: Lamp) => {
  const songs = state.sack
  if (songs < (state.isFighting ? leastLoad.boss : leastLoad.realm)) return
  state.sack = 0
  lamp.isFull = true
  lamp.outBar = state.clock.bar + 1
  state.bestDelivery = Math.max(state.bestDelivery, songs)
  if (songs >= sackSize && !moment.battle.feats.includes('fullSack')) moment.battle.feats.push('fullSack')
  const counted = Math.round(songs * lamp.pays * (songs >= sackSize ? fullSackPays : 1))
  state.delivered += counted
  moment.events.twist.push({ kind: 'delivered', position: { ...lamp.position }, value: songs })
  if (songs >= songsForGold) dropShrineGold(moment.battle, moment.player.position)
  if (state.isFighting) fireAtBoss(moment, lamp, songs)
  else countTowardQuest(moment, state, counted)
}
