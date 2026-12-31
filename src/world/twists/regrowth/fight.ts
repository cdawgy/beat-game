import type { BossKind } from '../../../bosses/bossList'
import { isBoss } from '../../creatures'
import { mapOf } from '../../mapOf'
import type { TwistMoment } from '../twist'
import { colours, patchesWithin } from './sheet'
import { isGreen, type RegrowthState } from './state'

const damageShare = { onAsh: 0.6, onGreen: 1.3 }
const leastScar = 4.3
const barsOfWarning = 3

export const floodsAtHalf: Partial<Record<BossKind, true>> = { witheredOne: true }

export const bossDamageShare = ({ greenShare }: RegrowthState) => damageShare.onAsh + (damageShare.onGreen - damageShare.onAsh) * greenShare

const turnToAsh = ({ patches, heal }: RegrowthState, turned: number[]) => {
  for (const patch of turned) {
    patches[patch] = colours.ash
    heal[patch] = 0
  }
}

export const enterFight = ({ battle }: TwistMoment, state: RegrowthState) => {
  const { arena } = mapOf(battle)
  state.isFighting = true
  state.marked = []
  state.arena = patchesWithin(arena.position, arena.radius).filter((patch) => state.countable[patch])
  turnToAsh(state, state.arena)
}

const scarGround = ({ battle, to }: TwistMoment, state: RegrowthState) => {
  for (const { hasLanded, hitBar, shape, source, centre, width } of battle.strikes) {
    if (hasLanded || hitBar > to || shape !== 'circle' || !source || !isBoss(source) || source.health <= 0) continue
    turnToAsh(state, patchesWithin(centre, Math.max(width, leastScar)))
  }
}

const tendFlood = ({ battle, to, events }: TwistMoment, state: RegrowthState) => {
  const boss = battle.enemies.find(isBoss)
  if (!boss || !floodsAtHalf[boss.kind]) return
  if (!state.hasFlooded && boss.health <= boss.fullHealth / 2) {
    state.hasFlooded = true
    state.floodBar = Math.floor(to) + barsOfWarning
    state.marked = state.arena.filter((patch) => isGreen(state.patches, patch))
    events.twist.push({ kind: 'floodCalled', position: { ...boss.position } })
  }
  if (state.floodBar === null || to < state.floodBar) return
  state.floodBar = null
  state.marked = []
  turnToAsh(state, state.arena)
}

export const tendFight = (moment: TwistMoment, state: RegrowthState) => {
  scarGround(moment, state)
  tendFlood(moment, state)
  let green = 0
  for (const patch of state.arena) if (isGreen(state.patches, patch)) green++
  state.greenShare = green / (state.arena.length || 1)
}
