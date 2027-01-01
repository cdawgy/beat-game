import { Group } from 'three'
import type { RescueId } from '../../../../world/rescues/rescueList'
import type { PrisonBuilder } from './prison'
import { coffinPrison, deadRootPrison, divingBellPrison, guardedCagePrison, iceBlockPrison, ironPrison, jackBoxPrison, lostPagePrison } from './shells'
import { coldFirePrison, dancePrison, stoneMaskPrison, twinStonePrison } from './ground'

const onlyChains: PrisonBuilder = () => ({ group: new Group() })

export const prisons: Record<RescueId, PrisonBuilder> = {
  crackedWall: onlyChains,
  fallingSlab: onlyChains,
  dance: dancePrison,
  lostPages: lostPagePrison,
  keeper: guardedCagePrison,
  deadRoots: deadRootPrison,
  stoneMasks: stoneMaskPrison,
  iceBlock: iceBlockPrison,
  divingBell: divingBellPrison,
  feast: coffinPrison,
  twinStones: twinStonePrison,
  threeBoxes: jackBoxPrison,
  ironWall: ironPrison,
  darkness: coldFirePrison,
}
