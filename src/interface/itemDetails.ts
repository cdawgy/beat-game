import { highestLevelOf, isWeapon, weaponStats, type ItemId, type Loadout, type WeaponId, type WeaponStats } from '../world/arsenal'
import { createElement } from './elements'

type Row = { label: string; read: (stats: WeaponStats) => string }

const rows: Row[] = [
  { label: 'Damage', read: ({ damage }) => String(Math.round(damage)) },
  { label: 'Attacks a bar', read: ({ hitsPerBar }) => String(hitsPerBar) },
  { label: 'Size', read: ({ size }) => `${Math.round(size * 100)}%` },
  { label: 'At once', read: ({ shots }) => String(shots) },
]

export const createLevelPips = (id: ItemId, level: number, gained = 0) => {
  const pips = createElement('span', 'facets')
  for (let step = 1; step <= highestLevelOf(id); step++) pips.append(createElement('i', step <= level ? 'filled' : step <= level + gained ? 'gained' : ''))
  return pips
}

const createBecomes = () => {
  const arrow = createElement('span', 'becomes')
  arrow.setAttribute('role', 'img')
  arrow.setAttribute('aria-label', 'to')
  return arrow
}

export const createStats = (id: ItemId, loadout: Loadout, evolved: WeaponId[], next?: Loadout) => {
  if (!isWeapon(id)) return null
  const now = weaponStats(id, loadout, evolved)
  const later = next ? weaponStats(id, next, evolved) : now
  const list = createElement('dl', 'stats')
  for (const { label, read } of rows) {
    const isChanged = read(now) !== read(later)
    const value = createElement('dd', isChanged ? 'better' : '', read(now))
    if (isChanged) value.append(createBecomes(), read(later))
    const row = createElement('div')
    row.append(createElement('dt', '', label), value)
    list.append(row)
  }
  return list
}
