import { showItem } from '../scene/items/itemShowcase'
import { appearanceOf, highestLevelOf, isWeapon, weapons, type ItemId, type WeaponId } from '../world/arsenal'
import type { Enhancement } from '../world/battle'
import type { Battle } from '../world/state'
import { rememberEvolution } from './discoveredPairs'
import { createElement, elementById } from './elements'
import { isInSeedLabel } from './seedLabels'
import { createSettlingGuard, isPressKey } from './settlingGuard'

const secondsBetweenReveals = 0.4
let stopViews: (() => void)[] = []

const countRepeats = (items: ItemId[]) =>
  items.reduce((counts, item) => counts.set(item, (counts.get(item) ?? 0) + 1), new Map<ItemId, number>())

const createReward = (id: ItemId, isEvolved: boolean, colour: string, name: string, detail: string, position: number) => {
  const reward = createElement('li', 'reward glass glass-arch glazed')
  reward.style.setProperty('--item-colour', colour)
  reward.style.animationDelay = `${position * secondsBetweenReveals}s`
  const pane = createElement('span', isEvolved ? 'window golden' : 'window')
  const view = createElement('canvas', 'model')
  pane.append(view)
  stopViews.push(showItem(view, id, isEvolved))
  reward.append(pane, createElement('strong', '', name), createElement('em', '', detail))
  return reward
}

const describeUpgrades = (upgrades: ItemId[], battle: Battle) =>
  [...countRepeats(upgrades)].map(([id, gained], position) => {
    const { name, colour } = appearanceOf(id, battle.evolved)
    const level = battle.loadout[id] ?? 0
    const levelText = level >= highestLevelOf(id) ? 'Max' : `Level ${level}`
    return createReward(id, isWeapon(id) && battle.evolved.includes(id), colour, name, `+${gained}, now ${levelText}`, position)
  })

const describeEvolution = (id: WeaponId) => {
  const { name, evolution, pair } = weapons[id]
  rememberEvolution(id)
  return {
    heading: `${name} has become ${evolution.name}`,
    rewards: [createReward(id, true, '#ffd45e', evolution.name, 'Evolved', 0)],
    description: `${name} and ${appearanceOf(pair).name} have joined. ${evolution.description}`,
  }
}

const describeEnhancement = (enhancement: Enhancement, battle: Battle) => {
  if ('evolution' in enhancement) return describeEvolution(enhancement.evolution)
  if (!enhancement.upgrades.length && enhancement.isLight) return { heading: 'Healed', rewards: [], description: 'Some of your wounds close.' }
  if (!enhancement.upgrades.length) return { heading: 'Fully healed', rewards: [], description: 'Your wounds close.' }
  return { heading: enhancement.isLight ? 'Small chest' : 'Treasure', rewards: describeUpgrades(enhancement.upgrades, battle), description: '' }
}

export const createTreasureScreen = () => {
  const screen = elementById('treasure')
  const heading = elementById('treasure-heading')
  const rewards = elementById('treasure-rewards')
  const description = elementById('treasure-description')
  const continueButton = elementById<HTMLButtonElement>('continue')
  const guard = createSettlingGuard()
  let afterwards = () => {}

  const proceed = () => {
    if (screen.hidden || guard.isSettling()) return
    screen.hidden = true
    stopViews.forEach((stop) => stop())
    afterwards()
  }

  continueButton.addEventListener('click', proceed)
  addEventListener('keydown', (event) => {
    if (screen.hidden || !isPressKey(event) || isInSeedLabel(event)) return
    event.preventDefault()
    event.stopImmediatePropagation()
    if (!event.repeat) proceed()
  })

  return {
    reveal(enhancement: Enhancement, battle: Battle, onContinue: () => void) {
      stopViews = []
      const described = describeEnhancement(enhancement, battle)
      heading.textContent = described.heading
      rewards.replaceChildren(...described.rewards)
      description.textContent = described.description
      screen.classList.toggle('evolution', 'evolution' in enhancement)
      screen.classList.toggle('light', enhancement.isLight && !('evolution' in enhancement))
      afterwards = onContinue
      screen.hidden = false
      guard.restart()
      continueButton.focus({ preventScroll: true })
    },
  }
}
