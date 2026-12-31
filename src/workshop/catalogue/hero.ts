import { Mesh } from 'three'
import { createHero } from '../../scene/hero/createHero'
import { heroes, startingLoadoutOf, type HeroId } from '../../world/heroes'
import { highestLevelOf, isWeapon, passives, weapons, type ItemId, type Loadout, type WeaponId } from '../../world/arsenal'
import { emptyBattle, exhibitOf, frameOf, hitShare } from './frames'
import type { Entry, Exhibit, Tick } from './types'

const topSpeed = 12
const healthBarOrder = 1000
const fullBuildSize = 4

const hideHealthBar = (hero: import('three').Object3D) =>
  hero.traverse((child) => {
    if (child instanceof Mesh && child.renderOrder >= healthBarOrder) child.visible = false
  })

const createHeroExhibit = (loadout: Loadout, evolved: WeaponId[], heroId: HeroId): Exhibit => {
  const hero = createHero()
  const battle = emptyBattle({ hero: heroId, loadout, evolved })
  let lastBeat = -1

  const attack = ({ barPosition, states }: Tick) => {
    const beat = Math.floor(barPosition * 4)
    if (beat === lastBeat) return
    lastBeat = beat
    battle.shockwaves = states.attacking ? [{ origin: { x: 0, z: 0 }, radius: 0, reach: 0, damage: 0, startsAtBar: barPosition, struck: new Set() }] : []
    battle.arrows = states.attacking ? [{ position: { x: 0, z: 0 }, heading: { x: 0, z: 1 }, size: 1, damage: 0, hitsLeft: 0, secondsLeft: 0, struck: new Set() }] : []
  }

  const update = (tick: Tick) => {
    attack(tick)
    battle.secondsSinceHurt = hitShare(tick) > 0.6 ? 0 : 10
    battle.health = tick.states.hit ? 99 : 100
    const frame = frameOf(tick, battle)
    frame.player.velocity.z = tick.states.moving && tick.isAnimating ? topSpeed : 0
    hero.update(frame)
    hideHealthBar(hero.group)
  }

  return exhibitOf([hero.group], update)
}

const heroEntry = (id: string, name: string, loadout: Loadout, evolved: WeaponId[], sourceFile: string, soundIds: string[], heroId: HeroId = 'wanderer'): Entry => ({
  id: `hero.${id}`,
  name,
  group: 'Hero',
  kind: 'hero',
  sourceFile,
  soundIds: [...soundIds, 'hero.hurt'],
  states: ['moving', 'attacking', 'hit'],
  make: () => createHeroExhibit(loadout, evolved, heroId),
})

const atHighest = (ids: ItemId[]): Loadout => Object.fromEntries(ids.map((id) => [id, highestLevelOf(id)]))

const soundsOfItem = (id: ItemId) => (isWeapon(id) ? [`weapon.${id}.hit`, `weapon.${id}.bar`] : [])

const hiddenHeroes = { vesper: 'her', orin: 'his', ysolde: 'her', twain: 'the', pim: 'his', corrin: 'his', brunna: 'her', aurel: 'her', tansy: 'her', osric: 'his', remy: 'his', oda: 'her', ixa: 'her', neve: 'her' } as const

const hiddenHeroEntries = (heroId: keyof typeof hiddenHeroes, fullBuild: ItemId[], everyId: ItemId[], weaponIds: WeaponId[]): Entry[] => {
  const file = `src/scene/hero/bodies/${heroId}.ts`
  const { name, startsWith } = heroes[heroId]
  return [
    heroEntry(`${heroId}.bare`, name, {}, [], file, ['rescue.fanfare'], heroId),
    heroEntry(`${heroId}.start`, `${name} with ${hiddenHeroes[heroId]} ${weapons[startsWith].name}`, startingLoadoutOf(heroes[heroId]), [], file, soundsOfItem(startsWith), heroId),
    heroEntry(`${heroId}.full`, `${name}, full build`, atHighest(fullBuild), [], file, [], heroId),
    heroEntry(`${heroId}.allEvolved`, `${name}, all evolved`, atHighest(everyId), weaponIds, file, ['hero.evolution'], heroId),
  ]
}

export const heroEntries = (): Entry[] => {
  const weaponIds = Object.keys(weapons) as WeaponId[]
  const passiveIds = Object.keys(passives) as ItemId[]
  const everyId: ItemId[] = [...weaponIds, ...passiveIds]
  const fullBuild = [...weaponIds.slice(0, fullBuildSize), ...passiveIds.slice(0, fullBuildSize)]
  const worn = everyId.map((id) =>
    heroEntry(`worn.${id}`, `Wearing ${isWeapon(id) ? weapons[id].name : passives[id].name}`, { [id]: 1 }, [], 'src/scene/hero/equipment.ts', soundsOfItem(id)),
  )
  const evolutions = weaponIds.map((id) =>
    heroEntry(`evolved.${id}`, `Evolution: ${weapons[id].evolution.name}`, atHighest([id, weapons[id].pair]), [id], 'src/scene/hero/ascension.ts', [...soundsOfItem(id), 'hero.evolution']),
  )
  return [
    heroEntry('bare', 'Bare hero', {}, [], 'src/scene/hero/bodies/wandererOutfits.ts', ['hero.levelUp']),
    ...(Object.keys(hiddenHeroes) as (keyof typeof hiddenHeroes)[]).flatMap((heroId) => hiddenHeroEntries(heroId, fullBuild, everyId, weaponIds)),
    ...worn,
    heroEntry('full', 'Full build', atHighest(fullBuild), [], 'src/scene/hero/createHero.ts', ['hero.levelUp']),
    ...evolutions,
    heroEntry('allEvolved', 'All evolved', atHighest(everyId), weaponIds, 'src/scene/hero/ascension.ts', ['hero.evolution']),
  ]
}
