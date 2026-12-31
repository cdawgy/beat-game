import { cursedCrown } from './cursedCrown/rules'
import { echoStone } from './echoStone/rules'
import { emberHeart } from './emberHeart/rules'
import { everburningCandle } from './everburningCandle/rules'
import { frozenTear } from './frozenTear/rules'
import { giantsBelt } from './giantsBelt/rules'
import { hourglass } from './hourglass/rules'
import { huntersEye } from './huntersEye/rules'
import { ironSkin } from './ironSkin/rules'
import { lodestone } from './lodestone/rules'
import { mirrorRune } from './mirrorRune/rules'
import { phoenixFeather } from './phoenixFeather/rules'
import { ravensCoin } from './ravensCoin/rules'
import { scholarsQuill } from './scholarsQuill/rules'
import { swiftBoots } from './swiftBoots/rules'
import { thornedMail } from './thornedMail/rules'
import { trollBlood } from './trollBlood/rules'
import { vampireFang } from './vampireFang/rules'
import { wanderersCloak } from './wanderersCloak/rules'
import { windrunnerQuiver } from './windrunnerQuiver/rules'

export const relics = {
  giantsBelt, windrunnerQuiver, emberHeart, mirrorRune, everburningCandle, ravensCoin,
  swiftBoots, huntersEye, echoStone, ironSkin, vampireFang, frozenTear, cursedCrown,
  trollBlood, scholarsQuill, wanderersCloak, thornedMail, phoenixFeather, lodestone, hourglass,
}

export type PassiveId = keyof typeof relics
export const passiveIds = Object.keys(relics) as PassiveId[]
