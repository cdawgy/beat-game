import '../styles/beforeRun.css'
import { chooseHero, chosenHero, isHeroOpen } from '../../profile/roster'
import { everyHero, startingLoadoutOf, type Hero } from '../../world/heroes'
import { createChoiceGroup } from '../choiceGroup'
import { create, createCanvas, createPicture } from '../elements'
import { createForwardButton } from '../forwardButton'
import { createPage } from '../page'
import type { MenuScreen } from '../screen'
import { snapshotOf, spin } from '../turntable'
import { heroSpecimen } from './heroSpecimen'
import { writeHero, writeUnknownHero } from './heroDetails'

type HeroScreenOptions = { onBack: () => void; onNext: () => void; onHeroChange?: () => void }

export const createHeroScreen = ({ onBack, onNext, onHeroChange }: HeroScreenOptions): MenuScreen => {
  const page = createPage('heroes', 'Choose your hero', onBack)
  const stand = create('div', 'm-hero-stand glass glass-cut')
  const details = create('div', 'm-hero-details glass glass-cut')
  const next = createForwardButton('Next', onNext)
  let release = () => {}

  const clear = () => {
    release()
    release = () => {}
    stand.replaceChildren()
  }

  const present = (hero: Hero) => {
    clear()
    const isOpen = isHeroOpen(hero.id)
    const canvas = createCanvas(isOpen ? hero.name : 'An unknown shape', isOpen ? '' : 'm-silhouette')
    stand.append(canvas)
    release = spin(canvas, heroSpecimen(hero.id, isOpen ? startingLoadoutOf(hero) : {}))
    details.replaceChildren(...(isOpen ? writeHero(hero) : writeUnknownHero(hero)))
    next.allow(isOpen)
  }

  const choose = (hero: Hero) => {
    present(hero)
    if (!isHeroOpen(hero.id) || hero === chosenHero()) return
    chooseHero(hero.id)
    onHeroChange?.()
  }

  const heroes = createChoiceGroup({
    label: 'Heroes',
    className: 'm-hero-choices',
    items: everyHero,
    fillCard: ({ id, name }) => [
      createPicture(snapshotOf(`hero.${id}`, () => heroSpecimen(id)), isHeroOpen(id) ? '' : 'm-silhouette'),
      create('span', 'm-spoken', isHeroOpen(id) ? name : '???'),
    ],
    onChoose: choose,
  })
  page.body.append(create('div', 'm-hero-hall', stand, details, heroes.element, next.element))

  return {
    element: page.element,
    open() {
      heroes.fill(chosenHero())
      present(chosenHero())
    },
    close: clear,
    handleKey: heroes.handleKey,
  }
}
