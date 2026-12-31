import { enemies } from '../../enemies/enemyList'
import type { Call } from '../../enemies/enemyType'
import { gemTiers } from '../../gemColours'
import { createSoundEffects } from '../../music/soundEffects'
import { tracks, zonesPerRealm, type Track } from '../../music/trackList'
import { stepsFollowing, weaponIds, weapons } from '../../world/arsenal'
import { enemiesOf, isCaller, nameOfEnemy } from '../../world/creatures'
import { grooveOf } from '../../world/grooves'
import { powerIds, powers } from '../../world/powers'
import { everyRealm, realms } from '../../world/realms'
import { stepsPerBar } from '../../world/rhythm'
import type { EnemyKind } from '../../world/state'
import type { Desk } from './desk'

export type SoundEffects = ReturnType<typeof createSoundEffects>
export type SoundDefinition = { id: string; name: string; group: string; sourceFile: string; play: (effects: SoundEffects, desk: Desk) => void; track?: Track }

const voiceParts = ['Call', 'Answer'] as const

const sound = (id: string, name: string, group: string, file: string, play: SoundDefinition['play']): SoundDefinition => ({ id, name, group, sourceFile: `src/music/${file}.ts`, play })

const cue = (effects: SoundEffects, desk: Desk, voice: string, steps: number[]) => {
  const start = desk.barPosition()
  steps.forEach((step) => effects.playCue({ voice, step, bar: start + (steps.length > 1 ? step / stepsPerBar : 0) }))
}

const nextSteps = new Map<string, number>()
const nextStep = (voice: string) => {
  const step = nextSteps.get(voice) ?? 0
  nextSteps.set(voice, (step + 1) % stepsPerBar)
  return step
}

const weaponSounds = () =>
  weaponIds.flatMap((id) => {
    const { name, base } = weapons[id]
    const barSteps = stepsFollowing(id, grooveOf(realms.plains, 0, false), base.hitsPerBar + 2).sort((first, second) => first - second)
    const sourceFile = `src/weapons/${id}/voice.ts`
    return [
      sound(`weapon.${id}.hit`, `${name}: one attack`, 'Weapons', 'weaponVoices', (effects, desk) => cue(effects, desk, id, [nextStep(id)])),
      sound(`weapon.${id}.bar`, `${name}: one bar`, 'Weapons', 'weaponVoices', (effects, desk) => cue(effects, desk, id, barSteps)),
    ].map((each) => ({ ...each, sourceFile }))
  })

const voicePair = (idStart: string, name: string, group: string, family: Call['sound'] | 'boss', track: Track) =>
  voiceParts.map((part): SoundDefinition => {
    const id = `${idStart}${part}`
    const play: SoundDefinition['play'] = (effects, desk) => cue(effects, desk, `${family}${part}`, [nextStep(id) * 2])
    return { ...sound(id, `${name} ${part.toLowerCase()}`, group, `genres/${track.setId}/voices`, play), track }
  })

const enemyCues = () =>
  everyRealm.flatMap((realm) =>
    enemiesOf(realm).filter(isCaller).flatMap((role) => voicePair(`enemy.${realm.id}.${role}`, `${nameOfEnemy(realm, role)} (${role})`, `Enemies of ${realm.name}`, enemies[role].call.sound, tracks[realm.set.id][0])),
  )

const bossCues = () => everyRealm.flatMap(({ boss, bossName, set }) => voicePair(`boss.${boss}.`, bossName, 'Bosses', 'boss', tracks[set.id][zonesPerRealm]))

const beatsPerBar = 4
const nextBeat = (desk: Desk) => Math.ceil(desk.barPosition() * beatsPerBar) / beatsPerBar

const somewhere = { x: 0, z: 0 }
const hit = (isCritical: boolean): SoundDefinition['play'] => (effects) => effects.playEnemyHit([{ position: somewhere, damage: 10, isCritical }])
const death = (kind: EnemyKind): SoundDefinition['play'] => (effects) => effects.playEnemyDeath([{ position: somewhere, kind }])

export const soundList: SoundDefinition[] = [
  ...weaponSounds(),
  ...enemyCues(),
  ...bossCues(),
  sound('boss.death', 'Boss death', 'Bosses', 'impacts', death('dragon')),
  sound('enemy.hit', 'Enemy hit', 'Enemies', 'impacts', hit(false)),
  sound('enemy.critical', 'Enemy critical hit', 'Enemies', 'impacts', hit(true)),
  sound('enemy.death', 'Enemy death', 'Enemies', 'impacts', death('footman')),
  sound('enemy.deathLarge', 'Large enemy death', 'Enemies', 'impacts', death('crusher')),
  sound('hero.hurt', 'Hero hurt', 'Hero', 'impacts', (effects) => effects.playPlayerHurt(20)),
  sound('hero.dodge', 'Slipping away from a hit', 'Hero', 'heroSounds', (effects) => effects.playDodge()),
  sound('hero.rising', 'Rising again', 'Hero', 'heroSounds', (effects) => effects.playRising()),
  sound('hero.levelUp', 'Level up', 'Hero', 'fanfares', (effects) => effects.playLevelUp()),
  sound('hero.evolution', 'Evolution fanfare', 'Hero', 'fanfares', (effects) => effects.playEvolution()),
  ...gemTiers.map(({ below }, index) =>
    sound(`pickup.gem.${index + 1}`, `Gem tier ${index + 1}`, 'Pickups', 'gemTwinkles', (effects) => effects.playGems([Number.isFinite(below) ? below - 1 : 200])),
  ),
  sound('pickup.potion', 'Potion', 'Pickups', 'fanfares', (effects) => effects.playPotion()),
  ...everyRealm.map(({ id, name }) => sound(`world.smash.${id}`, `Breakable smashed: ${name}`, 'World', 'smashSounds', (effects) => effects.playSmash(id))),
  ...powerIds.map((power) => sound(`pickup.power.${power}`, `Power-up: ${powers[power].name}`, 'Pickups', 'powerSounds', (effects) => effects.playPower(power))),
  sound('pickup.blast', 'Blast going off', 'Pickups', 'powerSounds', (effects, desk) => effects.playBlast(nextBeat(desk))),
  sound('rescue.wall', 'Hidden wall breaking', 'Rescue', 'rescueSounds', (effects) => effects.playWallBreak()),
  sound('rescue.chains', 'Chains under strain', 'Rescue', 'rescueSounds', (effects) => effects.playChainStrain(nextStep('rescue.chains') % 8)),
  sound('rescue.fanfare', 'Chains snapping, then the rescue fanfare', 'Rescue', 'rescueSounds', (effects) => effects.playRescue()),
  sound('world.gate', 'Gate opening', 'World', 'fanfares', (effects) => effects.playGateOpening()),
]
