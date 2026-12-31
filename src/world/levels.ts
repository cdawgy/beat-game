import { dragonRoad } from './levels/dragonRoad'
import { stairwayToDawn } from './levels/stairwayToDawn'
import { serpentsBack } from './levels/serpentsBack'
import { valleyOfEchoes } from './levels/valleyOfEchoes'
import { fallenCrown } from './levels/fallenCrown'
import { drownedKingdom } from './levels/drownedKingdom'
import { runeEngine } from './levels/runeEngine'
import { lastNight } from './levels/lastNight'
import { endlessRevel } from './levels/endlessRevel'
import { smugglersRun } from './levels/smugglersRun'
import { midnightQuarter } from './levels/midnightQuarter'
import type { Level } from './levels/level'
import { everyRealm } from './realms'
import { greenReturn } from './levels/greenReturn'
import { stoneCarnival } from './levels/stoneCarnival'
import { northWindRoad } from './levels/northWindRoad'

export type { Level } from './levels/level'

export const levels = { dragonRoad, stairwayToDawn, endlessRevel, smugglersRun, midnightQuarter, greenReturn, stoneCarnival, northWindRoad, drownedKingdom, serpentsBack, valleyOfEchoes, fallenCrown, runeEngine, lastNight }
export type LevelId = keyof typeof levels
export const everyLevel: Level[] = Object.values<Level>(levels).filter(({ isUnfinished }) => !isUnfinished)
const unfinishedRealms = Object.values<Level>(levels).flatMap(({ isUnfinished, realms }) => (isUnfinished ? realms : []))
export const shownRealms = everyRealm.filter((realm) => !unfinishedRealms.includes(realm))
export const firstLevel: Level = dragonRoad
