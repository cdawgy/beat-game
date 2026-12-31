import { boneFlute } from './boneFlute/rules'
import { dragonStaff } from './dragonStaff/rules'
import { elvenBow } from './elvenBow/rules'
import { frostOrb } from './frostOrb/rules'
import { graspingRoots } from './graspingRoots/rules'
import { moonblade } from './moonblade/rules'
import { moonGlaive } from './moonGlaive/rules'
import { ravenFlock } from './ravenFlock/rules'
import { runeMines } from './runeMines/rules'
import { runicHammer } from './runicHammer/rules'
import { sacredWard } from './sacredWard/rules'
import { serpentWhip } from './serpentWhip/rules'
import { shadowTwin } from './shadowTwin/rules'
import { soulLantern } from './soulLantern/rules'
import { spiritAxes } from './spiritAxes/rules'
import { starfall } from './starfall/rules'
import { stormTome } from './stormTome/rules'
import { sunLance } from './sunLance/rules'
import { thunderSpear } from './thunderSpear/rules'
import { tidalHorn } from './tidalHorn/rules'

export const weapons = {
  runicHammer, elvenBow, dragonStaff, stormTome, sacredWard, spiritAxes,
  moonblade, ravenFlock, moonGlaive, thunderSpear, serpentWhip, frostOrb, starfall,
  graspingRoots, boneFlute, shadowTwin, runeMines, sunLance, tidalHorn, soulLantern,
}

export type WeaponId = keyof typeof weapons
export const weaponIds = Object.keys(weapons) as WeaponId[]
