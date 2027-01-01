import { casing } from './casing'
import { feast } from './feast'
import { keeper } from './keeper'
import { lostPages } from './lostPages'
import type { Rescue } from './rescue'
import { stoneMasks } from './stoneMasks'
import { threeBoxes } from './threeBoxes'
import { twinStones } from './twinStones'
import { crackedWall, dance, darkness, divingBell, fallingSlab } from './waiting'

const rescues = {
  crackedWall, fallingSlab, dance, lostPages, keeper, deadRoots: casing, stoneMasks, iceBlock: casing, divingBell, feast, twinStones, threeBoxes, ironWall: casing, darkness,
}

export type RescueId = keyof typeof rescues

export const rescueOf = ({ rescue }: { rescue: RescueId }): Rescue => rescues[rescue]
