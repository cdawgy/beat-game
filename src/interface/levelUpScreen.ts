import { showItem } from '../scene/items/itemShowcase'
import { appearanceOf, describeNextLevel, isWeapon, partnerOf, type ItemId, type WeaponId } from '../world/arsenal'
import { banishCard, canUseAid, rerollCards, type AidId } from '../world/runAids'
import type { Battle } from '../world/state'
import type { Choice } from './createInterface'
import { hasDiscovered } from './discoveredPairs'
import { fillBelongings } from './belongings'
import { createElement, elementById } from './elements'
import { createLevelPips, createStats } from './itemDetails'
import { createRunAidButtons } from './runAidButtons'
import { createSettlingGuard, isPressKey } from './settlingGuard'

type Card = ItemId | 'rest'

const restAppearance = { name: 'Rest', colour: '#f6ecd4' }
const readingMilliseconds = 600

const stepOfArrow: Record<string, number> = { ArrowLeft: -1, ArrowUp: -1, ArrowRight: 1, ArrowDown: 1 }

const describePartner = (id: ItemId, battle: Battle) => {
  const partner = partnerOf(id)
  const weapon = isWeapon(id) ? id : (partner as WeaponId)
  if (!hasDiscovered(weapon)) return null
  return { name: appearanceOf(partner, battle.evolved).name, isOwned: Boolean(battle.loadout[partner]) }
}

const describeChoice = (choice: Card, battle: Battle) => {
  if (choice === 'rest') return { ...restAppearance, status: '', effect: 'Recover some health.', partner: null }
  const owned = battle.loadout[choice] ?? 0
  return {
    ...appearanceOf(choice, battle.evolved),
    status: owned ? `Level ${owned + 1}` : isWeapon(choice) ? 'New weapon' : 'New relic',
    effect: describeNextLevel(choice, battle.loadout),
    partner: describePartner(choice, battle),
  }
}

const createWindow = (choice: Card, battle: Battle, stopViews: (() => void)[]) => {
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

const createCard = (choice: Card, battle: Battle, position: number, stopViews: (() => void)[]) => {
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
  const heading = elementById('level-up-heading')
  const choices = elementById('choices')
  const carried = elementById('level-up-carried')
  const guard = createSettlingGuard(readingMilliseconds)
  let stopViews: (() => void)[] = []
  let offered: ItemId[] = []
  let battle: Battle
  let choose: (choice: Choice) => void
  let isBanishing = false
  const cards = () => [...choices.children] as HTMLButtonElement[]

  const moveFocus = (step: number) => {
    const all = [...cards(), ...aids.usable()]
    const current = all.indexOf(document.activeElement as HTMLButtonElement)
    const next = current < 0 ? 0 : (current + step + all.length) % all.length
    all[next]?.focus()
  }

  const canUse = (aid: AidId) => offered.length > 0 && canUseAid(battle, aid, offered)

  const aimBanish = (isAiming: boolean) => {
    isBanishing = isAiming
    heading.textContent = isBanishing ? 'Banish which card?' : 'Choose one'
    screen.classList.toggle('banishing', isBanishing)
    aids.show(battle, canUse, isBanishing)
  }

  const finish = (choice: Choice) => {
    screen.hidden = true
    stopViews.forEach((stop) => stop())
    choose(choice)
  }

  const pressCard = (card: Card) => {
    if (screen.hidden || guard.isSettling()) return
    if (isBanishing && card !== 'rest') deal(banishCard(battle, offered, card))
    else finish(card)
  }

  const deal = (drawn: ItemId[]) => {
    stopViews.forEach((stop) => stop())
    stopViews = []
    offered = drawn
    const dealt: Card[] = drawn.length ? drawn : ['rest']
    choices.replaceChildren(...dealt.map((choice, position) => {
      const card = createCard(choice, battle, position, stopViews)
      card.addEventListener('click', () => pressCard(choice))
      return card
    }))
    aimBanish(false)
    guard.restart()
    cards()[0].focus({ preventScroll: true })
  }

  const useAid = (aid: AidId) => {
    if (screen.hidden || guard.isSettling() || !canUse(aid)) return
    if (aid === 'banish') aimBanish(!isBanishing)
    else if (aid === 'reroll') deal(rerollCards(battle, offered))
    else finish('skip')
  }

  const aids = createRunAidButtons(elementById('run-aids'), useAid)

  addEventListener('keydown', (event) => {
    if (screen.hidden) return
    const aid = aids.aidOfKey(event)
    if (event.key in stepOfArrow) {
      event.preventDefault()
      if (!event.repeat) moveFocus(stepOfArrow[event.key])
    } else if (isPressKey(event)) {
      if (event.repeat || guard.isSettling()) event.preventDefault()
    } else if (event.repeat) return
    else if (aid) useAid(aid)
    else if (event.key === 'Escape' && isBanishing) aimBanish(false)
    else cards()[Number(event.key) - 1]?.click()
  })

  return {
    offer(drawn: ItemId[], current: Battle, onChoose: (choice: Choice) => void) {
      battle = current
      choose = onChoose
      fillBelongings(carried, battle)
      screen.hidden = false
      deal(drawn)
    },
  }
}
