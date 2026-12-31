import { weaponIds, weapons } from '../world/arsenal'
import { everyRealm } from '../world/realms'
import { enemySoundsOf } from './enemyVoices'
import { createFanfares } from './fanfares'
import { createGemTwinkles } from './gemTwinkles'
import { createGroundSounds } from './groundSounds'
import { createHeroSounds } from './heroSounds'
import { createImpacts } from './impacts'
import { createQuestSounds } from './questSounds'
import { combatOrbits } from './layers'
import type { Mixer } from './mixer'
import type { Sound, SoundStage } from './soundStage'
import { tracks } from './trackList'
import { weaponVoices } from './weaponVoices'

type WorkbenchSound = { id: string; group: string; label: string; play: () => void }

const nowhere = { x: 0, z: 0 }
const manyHits = 6
const streakLength = 10
const roleNames = { charger: 'Charger', shooter: 'Shooter', crusher: 'Crusher', drifter: 'Drifter', boss: 'Boss' }

export const createWorkbenchSounds = (stage: SoundStage, mixer: Mixer) => {
  const impacts = createImpacts(stage, mixer)
  const gems = createGemTwinkles(stage)
  const fanfares = createFanfares(stage)
  const quest = createQuestSounds(stage)
  const hero = createHeroSounds(stage)
  const ground = createGroundSounds(stage)
  const drumButtons = [0, 1, 2, 3, 4].flatMap((order) =>
    (['called', 'struck'] as const).map((kind): WorkbenchSound => ({ id: `drum.${order}.${kind}`, group: 'War drums', label: `Drum ${order + 1}, ${kind}`, play: () => quest.playDrumBeats([{ kind, order }]) })),
  )
  const playWeapon = (sounds: Sound[]) => stage.play(combatOrbits.weapons, sounds, stage.nextStepTime())
  const hit = (isCritical: boolean, enemies: number) => () => impacts.playEnemyHit(Array.from({ length: enemies }, () => ({ position: nowhere, damage: 10, isCritical })))

  const weaponSounds = weaponIds.flatMap((id): WorkbenchSound[] => {
    const { tick, feature, depth, signature } = weaponVoices[id]
    const { name, evolution } = weapons[id]
    return [
      { id: `weapon.${id}.feature`, group: 'Weapons', label: name, play: () => playWeapon(feature(0)) },
      { id: `weapon.${id}.tick`, group: 'Weapons', label: `${name}, in the background`, play: () => playWeapon(tick(0)) },
      { id: `weapon.${id}.depth`, group: 'Weapons', label: `${name}, high level`, play: () => playWeapon([...feature(0), ...depth(0)]) },
      { id: `weapon.${id}.signature`, group: 'Evolved weapons', label: evolution.name, play: () => playWeapon(signature()) },
    ]
  })

  const enemySounds = everyRealm.flatMap(({ id, name, set }) =>
    (Object.keys(roleNames) as (keyof typeof roleNames)[]).flatMap((role) =>
      (['Call', 'Answer'] as const).map((part): WorkbenchSound => ({
        id: `enemy.${id}.${role}${part}`,
        group: `Enemies of ${name}`,
        label: `${roleNames[role]} ${part.toLowerCase()}`,
        play() {
          const time = stage.nextStepTime()
          const { mode, tonic } = stage.trackPlaying()
          mixer.makeRoomAt(time)
          stage.play(combatOrbits.enemies, enemySoundsOf({ ...tracks[set.id][0], mode, tonic }, `${role}${part}`, 0), time)
        },
      })),
    ),
  )

  const sounds: WorkbenchSound[] = [
    ...weaponSounds,
    ...enemySounds,
    { id: 'hit.normal', group: 'Fighting', label: 'Hit', play: hit(false, 1) },
    { id: 'hit.many', group: 'Fighting', label: 'Many enemies hit', play: hit(false, manyHits) },
    { id: 'hit.critical', group: 'Fighting', label: 'Critical hit', play: hit(true, 1) },
    { id: 'death.small', group: 'Fighting', label: 'Enemy death', play: () => impacts.playEnemyDeath([{ position: nowhere, kind: 'footman' }]) },
    { id: 'death.large', group: 'Fighting', label: 'Large enemy death', play: () => impacts.playEnemyDeath([{ position: nowhere, kind: 'crusher' }]) },
    { id: 'death.boss', group: 'Fighting', label: 'Boss death', play: () => impacts.playEnemyDeath([{ position: nowhere, kind: 'dragon' }]) },
    { id: 'hurt.light', group: 'Fighting', label: 'Hurt, light', play: () => impacts.playPlayerHurt(8) },
    { id: 'hurt.heavy', group: 'Fighting', label: 'Hurt, heavy', play: () => impacts.playPlayerHurt(32) },
    { id: 'dodge', group: 'Fighting', label: 'Slipping away from a hit', play: hero.playDodge },
    { id: 'rising', group: 'Fighting', label: 'Rising again', play: hero.playRising },
    ...[1, 8, 30].map((value): WorkbenchSound => ({ id: `gem.${value}`, group: 'Rewards', label: `Gem worth ${value}`, play: () => gems.playGems([value]) })),
    { id: 'gem.streak', group: 'Rewards', label: `${streakLength} gems in a row`, play: () => Array.from({ length: streakLength }, (_, index) => setTimeout(() => gems.playGems([1]), index * 130)) },
    { id: 'potion', group: 'Rewards', label: 'Potion', play: fanfares.playPotion },
    { id: 'levelUp', group: 'Rewards', label: 'Level up', play: fanfares.playLevelUp },
    { id: 'evolution', group: 'Rewards', label: 'Evolution', play: fanfares.playEvolution },
    ...drumButtons,
    { id: 'drum.missed', group: 'War drums', label: 'Wrong drum', play: () => quest.playDrumBeats([{ kind: 'missed', order: 0 }]) },
    { id: 'coin', group: 'Rewards', label: 'Coin', play: () => quest.playCoins(1) },
    { id: 'questStep', group: 'Journey', label: 'Quest step finished', play: quest.playQuestStep },
    { id: 'questFinished', group: 'Journey', label: 'Quest finished', play: quest.playQuestFinished },
    { id: 'gate', group: 'Journey', label: 'Seal broken', play: fanfares.playGateOpening },
    { id: 'bossEntrance', group: 'Journey', label: 'Boss entrance', play: fanfares.playBossEntrance },
    { id: 'ground.cracked', group: 'Falling ground', label: 'Ground cracks', play: ground.playGroundCracked },
    { id: 'ground.fell', group: 'Falling ground', label: 'Ground falls', play: ground.playGroundFell },
    { id: 'ground.playerFell', group: 'Falling ground', label: 'Falling with the ground', play: ground.playPlayerFell },
  ]
  return { sounds, advance: impacts.releaseImpacts }
}
