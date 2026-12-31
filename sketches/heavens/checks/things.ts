import * as relics from 'SRC/world/relics'

import { bossLooks, creatureOf as creature } from 'SRC/scene/creatures/catalogue'
import { weaponVoices } from 'SRC/music/weaponVoices'
import { soundsOfSmash } from 'SRC/music/smashSounds'
import { looks } from 'SRC/scene/looks'
import * as rhythm from 'SRC/world/rhythm'
import { grooveOf } from 'SRC/world/grooves'
import { happyHardcore } from 'SRC/music/genres/happyHardcore/set'
export { traits } from 'SRC/world/creatures'
export const relicFunctions: Record<string, (loadout: any) => number> = { ...Object.fromEntries(['paceGain', 'criticalStrength', 'echoChance', 'damageTakenShare', 'drainChance', 'chillOfHits', 'hordeGain', 'worthGain', 'healingPerSecond', 'learningGain', 'dodgeChance', 'thornDamage', 'risingShare', 'pullGain', 'safetyGain'].map((name) => [name, (relics as any)[name]])), criticalChance: relics.criticalChance, burnShare: relics.burnShare, durationScale: relics.durationScale }
export const creatureOf = (realm: string, role: string) => creature(realm as any, role as any)
export const bossCreature = (kind: string) => (bossLooks as any)[kind]
export const voiceOf = (id: string) => (weaponVoices as any)[id]
export const smashOf = (realm: string) => () => soundsOfSmash(realm as any)
export const breakableOf = (realm: string) => (looks as any)[realm].breakable
export const allGrooves = (realms: any[]) => [...realms, { set: happyHardcore }].map((realm) => [0, 1, 2, 3].map((zone) => grooveOf(realm, zone, zone === 3)))
export { drawUpgradeChoices } from 'SRC/world/arsenal'
export { extrasOnStep } from 'SRC/world/relics'
export const { writeRhythms, varyRhythms } = rhythm
