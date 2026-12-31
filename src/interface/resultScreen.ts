import { deedOf } from '../profile/deeds'
import { portraitOf } from '../scene/items/itemShowcase'
import { appearanceOf, type ItemId } from '../world/arsenal'
import { currentLevel } from '../world/progress'
import type { Battle } from '../world/state'
import { fillBelongings } from './belongings'
import { createElement, elementById, formatTime } from './elements'
import { createSettlingGuard, isPressKey } from './settlingGuard'

const createUnlockedItem = (id: ItemId) => {
  const { name, colour } = appearanceOf(id)
  const item = createElement('li', 'unlocked glass glass-cut glazed')
  item.style.setProperty('--item-colour', colour)
  const portrait = createElement('img')
  portrait.src = portraitOf(id, false)
  portrait.alt = ''
  item.append(portrait, createElement('strong', '', name), createElement('small', '', deedOf(id) ?? ''))
  return item
}

const showUnlocked = (unlocked: ItemId[]) => {
  elementById('result-unlocked').hidden = !unlocked.length
  elementById('result-unlocked-items').replaceChildren(...unlocked.map(createUnlockedItem))
}

export const createResultScreen = () => {
  const screen = elementById('result')
  const againButton = elementById<HTMLButtonElement>('again')
  const guard = createSettlingGuard()
  const menuButton = elementById<HTMLButtonElement>('to-menu')
  let playAgain = () => {}
  let leave = () => {}

  againButton.addEventListener('click', () => {
    if (!guard.isSettling()) playAgain()
  })
  menuButton.addEventListener('click', () => {
    if (!guard.isSettling()) leave()
  })
  const ignoreHeldKeys = (event: KeyboardEvent) => {
    if (isPressKey(event) && (event.repeat || guard.isSettling())) event.preventDefault()
  }
  againButton.addEventListener('keydown', ignoreHeldKeys)
  menuButton.addEventListener('keydown', ignoreHeldKeys)

  return {
    onAgain(handler: () => void) {
      playAgain = handler
    },
    onLeave(handler: () => void) {
      leave = handler
    },
    open(battle: Battle, unlocked: ItemId[]) {
      const isVictory = battle.outcome === 'victorious'
      elementById('result-heading').textContent = isVictory ? currentLevel(battle).victory : 'You have fallen'
      elementById('result-time').textContent = formatTime(battle.secondsSurvived)
      elementById('result-level').textContent = String(battle.level)
      elementById('result-slain').textContent = String(battle.kills)
      elementById('result-gold').textContent = String(battle.gold)
      fillBelongings(elementById('result-belongings'), battle)
      showUnlocked(unlocked)
      screen.classList.toggle('victory', isVictory)
      screen.hidden = false
      guard.restart()
      againButton.focus({ preventScroll: true })
    },
    close() {
      screen.hidden = true
      againButton.blur()
    },
  }
}
