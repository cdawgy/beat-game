import { portraitOf } from '../scene/items/itemShowcase'
import { appearanceOf, highestLevelOf, isWeapon, ownedItems, type ItemId } from '../world/arsenal'
import type { Battle } from '../world/state'
import { createElement } from './elements'

export type HasChanged = (id: ItemId) => boolean

const nothingHasChanged: HasChanged = () => false

const createToken = (id: ItemId, battle: Battle, hasChanged: HasChanged) => {
  const { name, colour } = appearanceOf(id, battle.evolved)
  const level = battle.loadout[id] ?? 0
  const levelText = level >= highestLevelOf(id) ? 'Max' : String(level)
  const isEvolved = isWeapon(id) && battle.evolved.includes(id)
  const token = createElement('span', 'token glass glass-hex glazed')
  token.classList.toggle('evolved', isEvolved)
  token.classList.toggle('changed', hasChanged(id))
  token.title = name
  token.setAttribute('role', 'img')
  token.setAttribute('aria-label', `${name}, level ${levelText}`)
  token.style.setProperty('--item-colour', colour)
  const portrait = createElement('img')
  portrait.src = portraitOf(id, isEvolved)
  portrait.alt = ''
  const well = createElement('span', 'token-well')
  well.append(portrait)
  token.append(well, createElement('small', '', levelText))
  return token
}

const bagPicture = `<svg viewBox="0 0 32 32" aria-hidden="true">
  <path d="M12.5 6.5q0-3 3.5-3t3.5 3" fill="none" stroke="#e8b868" stroke-width="2"/>
  <rect x="3" y="16" width="6" height="10" rx="2.5" fill="#8a5a30"/><rect x="23" y="16" width="6" height="10" rx="2.5" fill="#8a5a30"/>
  <path d="M7 14q0-8 9-8t9 8v12q0 3-3 3H10q-3 0-3-3z" fill="#b8763c"/>
  <path d="M7 13.5q0-7.5 9-7.5t9 7.5v3.5q-9 4-18 0z" fill="#e8b868"/>
  <rect x="11" y="21.5" width="10" height="6" rx="1.5" fill="#8a5a30"/>
  <path d="M12 14v6.5M20 14v6.5" stroke="#5a3617" stroke-width="2" stroke-linecap="round"/>
</svg>`

const createBag = (count: number) => {
  const bag = createElement('span', 'bag glass glass-hex')
  bag.innerHTML = bagPicture
  bag.setAttribute('role', 'button')
  bag.setAttribute('aria-label', `Your pack, ${count} items`)
  return bag
}

const createRow = (ids: ItemId[], battle: Battle, hasChanged: HasChanged) => {
  const row = createElement('div', 'token-row')
  row.append(...ids.map((id) => createToken(id, battle, hasChanged)))
  return row
}

export const fillBelongings = (container: HTMLElement, battle: Battle, hasChanged = nothingHasChanged) => {
  const ids = ownedItems(battle.loadout)
  container.replaceChildren(
    createBag(ids.length),
    createRow(ids.filter(isWeapon), battle, hasChanged),
    createRow(ids.filter((id) => !isWeapon(id)), battle, hasChanged),
  )
}
