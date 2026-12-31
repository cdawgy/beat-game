import { Mesh } from 'three'
import { bossLooks, creatureOf } from '../../scene/creatures/catalogue'
import { createChestGeometry } from '../../scene/effects/treasureChests'
import { solidMaterial } from '../../scene/effects/materials'
import { portraitOf, showItem } from '../../scene/items/itemShowcase'
import { appearanceOf, highestLevelOf, type ItemId } from '../../world/arsenal'
import { firstHero, startingLoadoutOf, type HeroId } from '../../world/heroes'
import { firstLevel } from '../../world/levels'
import { create, createCanvas, createPicture } from '../elements'
import { heroSpecimen } from '../heroes/heroSpecimen'
import { creatureSpecimen, snapshotOf, spin, type Specimen } from '../turntable'

export type Picture = { element: HTMLElement; release: () => void }

const hasTouch = matchMedia('(pointer: coarse)').matches
const hiddenHeroes: HeroId[] = ['orin', 'vesper', 'brunna', 'pim']
const starter = firstHero.startsWith
const [firstRealm] = firstLevel.realms

const scene = (name: string, children: (Node | string)[], releases: (() => void)[] = []): Picture => {
  const element = create('div', `m-scene m-scene-${name}`, ...children)
  element.setAttribute('aria-hidden', 'true')
  return { element, release: () => releases.forEach((release) => release()) }
}

const piece = (className: string, ...children: (Node | string)[]) => create('span', className, ...children)

const liveHero = () => {
  const canvas = createCanvas('')
  return { canvas, release: spin(canvas, heroSpecimen(firstHero.id, startingLoadoutOf(firstHero))) }
}

const stillHero = () => createPicture(snapshotOf('guide.hero', () => heroSpecimen(firstHero.id, startingLoadoutOf(firstHero))), 'm-guide-hero')
const goblin = (role: 'footman' | 'swarmling', className = '') => createPicture(snapshotOf(`creature.${firstRealm.id}.${role}`, () => creatureSpecimen(creatureOf(firstRealm.id, role))), className)
const boss = () => createPicture(snapshotOf(`creature.${firstRealm.boss}`, () => creatureSpecimen(bossLooks[firstRealm.boss])), 'm-guide-boss')

const chestSpecimen = (): Specimen => {
  const chest = new Mesh(createChestGeometry(), solidMaterial())
  return { object: chest, animate: () => {}, dispose: () => (chest.geometry.dispose(), chest.material.dispose()) }
}
const chest = () => createPicture(snapshotOf('guide.chest', chestSpecimen))

const tinted = <Tinted extends HTMLElement>(element: Tinted, id: ItemId) => {
  element.style.setProperty('--item-colour', appearanceOf(id).colour)
  return element
}

const itemPane = (id: ItemId) => tinted(piece('m-guide-pane glazed glass glass-hex', createPicture(portraitOf(id, false))), id)

const facets = (count: number) => piece('facets', ...Array.from({ length: count }, () => create('i', 'filled')))

const stage = (pane: Node, title: string, ...note: (Node | string)[]) => piece('m-guide-stage', pane, create('strong', '', title), ...note)

const chooseHero = () => {
  const { canvas, release } = liveHero()
  const silhouettes = hiddenHeroes.map((id) => piece('m-guide-stranger', createPicture(snapshotOf(`hero.${id}`, () => heroSpecimen(id)), 'm-silhouette')))
  const badge = piece('m-guide-badge', itemPane(starter), create('strong', '', appearanceOf(starter).name))
  return scene('heroes', [...silhouettes.slice(0, 2), piece('m-guide-star', canvas, badge), ...silhouettes.slice(2)], [release])
}

const steer = () => {
  const { canvas, release } = liveHero()
  const controls = hasTouch
    ? piece('m-guide-thumb', create('i', ''))
    : piece('m-guide-keys', ...['W', 'A', 'S', 'D'].map((key) => create('kbd', '', key)))
  const rings = [create('i', 'm-guide-ring'), create('i', 'm-guide-ring')]
  const horde = [goblin('footman'), goblin('swarmling'), goblin('footman'), goblin('swarmling'), goblin('footman')].map((picture) => piece('m-guide-foe', picture))
  return scene('steer', [...rings, ...horde, piece('m-guide-walker', canvas), controls], [release])
}

const offer = (id: ItemId, kind: string) =>
  tinted(piece('m-guide-card glazed glass glass-cut', createPicture(portraitOf(id, false)), create('strong', '', appearanceOf(id).name), create('small', '', kind)), id)

const collect = () =>
  scene('collect', [
    piece('m-guide-drop', goblin('footman'), create('i', 'm-guide-gem'), create('i', 'm-guide-gem'), create('i', 'm-guide-gem')),
    create('i', 'm-guide-arrow'),
    piece('m-guide-cards', offer('elvenBow', 'Weapon'), offer(starter, 'Weapon'), offer('giantsBelt', 'Relic')),
  ])

const evolve = () => {
  const canvas = createCanvas('')
  const evolved = appearanceOf(starter, [starter])
  return scene('evolve', [
    stage(itemPane(starter), appearanceOf(starter).name, facets(highestLevelOf(starter)), create('small', '', 'At its highest level')),
    create('b', '', '+'),
    stage(itemPane('giantsBelt'), appearanceOf('giantsBelt').name, create('small', '', 'Its matching relic')),
    create('b', '', '+'),
    stage(piece('m-guide-pane m-guide-gold glass glass-hex', chest()), 'A chest', create('small', '', 'Open any one')),
    create('b', '', '='),
    piece('m-guide-stage m-guide-result', piece('m-guide-rays', canvas), create('strong', '', evolved.name)),
  ], [showItem(canvas, starter, true)])
}

const travel = () => {
  const stops = firstLevel.realms.map(({ palette }) => {
    const stop = create('i', '')
    palette.forEach((colour, index) => stop.style.setProperty(`--realm-${index + 1}`, colour))
    return stop
  })
  const crowd = piece('m-guide-pane m-guide-crowd glass glass-hex', goblin('swarmling'), goblin('footman'), goblin('swarmling'))
  return scene('travel', [
    piece('m-guide-road',
      stage(crowd, 'Quest', create('small', '', 'Three steps')),
      create('i', 'm-guide-arrow'),
      stage(piece('m-guide-pane m-guide-danger glass glass-hex', boss()), 'Boss', create('small', '', 'The way opens')),
      create('i', 'm-guide-arrow'),
      stage(piece('m-guide-pane m-guide-gold glass glass-hex', chest()), 'Chest', create('small', '', 'Your reward')),
      create('i', 'm-guide-arrow'),
      stage(piece('m-guide-pane m-guide-door glass glass-hex', create('i', '')), 'Door', create('small', '', 'To the next realm')),
    ),
    piece('m-guide-realms', ...stops),
  ])
}

const dodge = () =>
  scene('dodge', [
    piece('m-guide-moment glass glass-cut', create('strong', '', '1. The call'), boss(), create('i', 'm-guide-mark'), stillHero()),
    piece('m-guide-moment m-guide-hit glass glass-cut', create('strong', '', '2. The hit'), boss(), create('i', 'm-guide-mark'), create('i', 'm-guide-step'), stillHero()),
  ])

export const guidePictures = { chooseHero, steer, collect, evolve, travel, dodge }
