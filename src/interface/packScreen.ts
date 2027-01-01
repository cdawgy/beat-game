import { showItem } from '../scene/items/itemShowcase'
import { appearanceOf, highestLevelOf, isWeapon, ownedItems, type ItemId } from '../world/arsenal'
import { slotsWith } from '../world/runAids'
import type { Battle } from '../world/state'
import { createElement, elementById } from './elements'
import { createLevelPips, createStats } from './itemDetails'

const openingKeys = ['Tab', 'Escape', 'KeyI']

export const createPackScreen = () => {
  const screen = elementById('pack')
  const weaponList = elementById('pack-weapons')
  const relicList = elementById('pack-relics')
  const closeButton = elementById<HTMLButtonElement>('pack-close')
  let stopViews: (() => void)[] = []
  let afterwards = () => {}

  const createRow = (id: ItemId, { loadout, evolved }: Battle) => {
    const isEvolved = isWeapon(id) && evolved.includes(id)
    const { name, colour, introduction } = appearanceOf(id, evolved)
    const level = loadout[id] ?? 0
    const row = createElement('li', isEvolved ? 'pack-item evolved glass glass-cut glazed' : 'pack-item glass glass-cut glazed')
    row.style.setProperty('--item-colour', colour)
    const pane = createElement('span', isEvolved ? 'window golden' : 'window')
    const view = createElement('canvas', 'model')
    pane.append(view)
    stopViews.push(showItem(view, id, isEvolved))
    const words = createElement('div', 'words')
    const heading = createElement('div', 'heading')
    heading.append(createElement('strong', '', name), createElement('em', '', isEvolved ? 'Evolved' : level >= highestLevelOf(id) ? 'Highest level' : `Level ${level}`))
    words.append(heading, createLevelPips(id, level), createElement('p', '', isWeapon(id) ? introduction : `Each level: ${introduction}`))
    const stats = createStats(id, loadout, evolved)
    if (stats) words.append(stats)
    row.append(pane, words)
    return row
  }

  const fill = (list: HTMLElement, ids: ItemId[], battle: Battle) => {
    const empty = Array.from({ length: Math.max(0, slotsWith(battle.aids) - ids.length) }, () => createElement('li', 'pack-item empty glass glass-cut', 'Empty'))
    list.replaceChildren(...ids.map((id) => createRow(id, battle)), ...empty)
  }

  const close = () => {
    if (screen.hidden) return
    screen.hidden = true
    stopViews.forEach((stop) => stop())
    afterwards()
  }

  closeButton.addEventListener('click', close)

  return {
    isKey: (event: KeyboardEvent) => openingKeys.includes(event.code),
    isOpen: () => !screen.hidden,
    close,
    open(battle: Battle, onClose: () => void) {
      stopViews = []
      afterwards = onClose
      const ids = ownedItems(battle.loadout)
      fill(weaponList, ids.filter(isWeapon), battle)
      fill(relicList, ids.filter((id) => !isWeapon(id)), battle)
      screen.hidden = false
      closeButton.focus({ preventScroll: true })
    },
  }
}
