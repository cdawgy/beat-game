import type { HiddenCell } from '../../hiddenCell'
import { distanceBetween } from '../../maths'
import type { TwistMoment } from '../twist'
import { colours, patchesWithin, sidesOfPatch } from './sheet'
import type { RegrowthState } from './state'

const reachOfWall = 12
const watchingReach = 24
const patchesToGrow = 6
const barsOpen = 12

export type ThinGround = { patches: number[]; hasGrown: boolean; openUntilBar: number }

export const thinGroundBy = ({ wall }: HiddenCell, countable: Uint8Array, isField: Uint8Array): ThinGround => ({
  patches: patchesWithin(wall, reachOfWall).filter((patch) => countable[patch] && !isField[patch] && sidesOfPatch(patch).some((side) => side >= 0 && countable[side])),
  hasGrown: false,
  openUntilBar: 0,
})

export const watchThinGround = ({ battle, player, to }: TwistMoment, { thinGround, patches }: RegrowthState) => {
  if (!thinGround || !battle.captive) return
  const green = thinGround.patches.filter((patch) => patches[patch] === colours.green).length
  if (green >= Math.min(patchesToGrow, thinGround.patches.length)) thinGround.hasGrown = true
  if (green || !thinGround.hasGrown) return
  thinGround.hasGrown = false
  if (distanceBetween(player.position, battle.captive.cell.wall) <= watchingReach) thinGround.openUntilBar = to + barsOpen
}
