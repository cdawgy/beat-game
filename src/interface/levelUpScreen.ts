import { showItem } from '../scene/items/itemShowcase'
import { appearanceOf, describeNextLevel, isWeapon, partnerOf, type ItemId, type WeaponId } from '../world/arsenal'
import type { Battle } from '../world/state'
import type { Choice } from './createInterface'
import { hasDiscovered } from './discoveredPairs'
import { fillBelongings } from './belongings'
import { createElement, elementById } from './elements'
import { createLevelPips, createStats } from './itemDetails'
import { createSettlingGuard, isPressKey } from './settlingGuard'

const restAppearance = { name: 'Rest', colour: '#f6ecd4' }
const readingMilliseconds = 600

const stepOfArrow: Record<string, number> = { ArrowLeft: -1, ArrowUp: -1, ArrowRight: 1, ArrowDown: 1 }

const describePartner = (id: ItemId, battle: Battle) => {
  const partner = partnerOf(id)
  const weapon = isWeapon(id) ? id : (partner as WeaponId)
  if (!hasDiscovered(weapon)) return null
  return { name: appearanceOf(partner, battle.evolved).name, isOwned: Boolean(battle.loadout[partner]) }
}

const describeChoice = (choice: Choice, battle: Battle) => {
  if (choice === 'rest') return { ...restAppearance, status: '', effect: 'Recover some health.', partner: null }
  const owned = battle.loadout[choice] ?? 0
  return {
    ...appearanceOf(choice, battle.evolved),
    status: owned ? `Level ${owned + 1}` : isWeapon(choice) ? 'New weapon' : 'New relic',
    effect: describeNextLevel(choice, battle.loadout),
    partner: describePartner(choice, battle),
  }
}

const createWindow = (choice: Choice, battle: Battle, stopViews: (() => void)[]) => {
  const pane = createElement('span', 'window')
  const view = createElement('canvas', 'model')
  if (choice !== 'rest') stopViews.push(showItem(view, choice, isWeapon(choice) && battle.evolved.includes(choice)))
  pane.append(view)
  return pane
}

const describeGrowth = (id: ItemId, { loadout, evolved }: Battle) => {
  const level = loadout[id] ?? 0
  const stats = createStats(id, { ...loadout, [id]: Math.max(1, level) }, evolved, { ...loadout, [id]: level + 1 })
  return [createLevelPips(id, level, 1), ...(stats ? [stats] : [])]
}

const createCard = (choice: Choice, battle: Battle, position: number, stopViews: (() => void)[]) => {
  const { name, colour, status, effect, partner } = describeChoice(choice, battle)
  const card = createElement('button', 'card glass glass-arch glazed')
  card.type = 'button'
  card.style.setProperty('--item-colour', colour)
  card.append(
    createWindow(choice, battle, stopViews),
    createElement('strong', 'name', name),
    createElement('em', 'status', status),
    createElement('span', 'effect', effect),
  )
  if (choice !== 'rest') card.append(...describeGrowth(choice, battle))
  if (partner) card.append(createElement('span', partner.isOwned ? 'partner owned' : 'partner', `Pairs with ${partner.name}`))
  card.append(createElement('kbd', '', String(position + 1)))
  return card
}

export const createLevelUpScreen = () => {
  const screen = elementById('level-up')
  const choices = elementById('choices')
  const carried = elementById('level-up-carried')
  const guard = createSettlingGuard(readingMilliseconds)
  let stopViews: (() => void)[] = []
  const cards = () => [...choices.children] as HTMLButtonElement[]

  const moveFocus = (step: number) => {
    const all = cards()
    const current = all.indexOf(document.activeElement as HTMLButtonElement)
    const next = current < 0 ? 0 : (current + step + all.length) % all.length
    all[next]?.focus()
  }

  addEventListener('keydown', (event) => {
    if (screen.hidden) return
    if (event.key in stepOfArrow) {
      event.preventDefault()
      if (!event.repeat) moveFocus(stepOfArrow[event.key])
    } else if (isPressKey(event)) {
      if (event.repeat || guard.isSettling()) event.preventDefault()
    } else if (!event.repeat) cards()[Number(event.key) - 1]?.click()
  })

  return {
    offer(offered: Choice[], battle: Battle, choose: (choice: Choice) => void) {
      stopViews = []
      choices.replaceChildren(...offered.map((choice, position) => {
        const card = createCard(choice, battle, position, stopViews)
        card.addEventListener('click', () => {
          if (screen.hidden || guard.isSettling()) return
          screen.hidden = true
          stopViews.forEach((stop) => stop())
          choose(choice)
        })
        return card
      }))
      fillBelongings(carried, battle)
      screen.hidden = false
      guard.restart()
      cards()[0]?.focus({ preventScroll: true })
    },
  }
}
