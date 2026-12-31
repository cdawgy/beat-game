import { isWeapon, partnerOf, passives, weapons, type ItemId, type WeaponId } from '../../world/arsenal'
import { create, createButton, createRune } from '../elements'
import { hasEvolutionBeenFound, isFound, levelsOf, lockedDeedOf, type CodexEntry } from './codexEntries'

type Visit = (key: string) => void

export const nameOf = (entry: CodexEntry) => {
  if (!isFound(entry)) return '???'
  if (entry.isEvolved) return weapons[entry.id as WeaponId].evolution.name
  return isWeapon(entry.id) ? weapons[entry.id].name : passives[entry.id].name
}

export const colourOf = ({ id }: CodexEntry) => appearance(id).colour

const appearance = (id: ItemId) => (isWeapon(id) ? weapons[id] : passives[id])

const link = (label: string, key: string, visit: Visit) => createButton('m-link', () => visit(key), label)

const recipe = (weapon: WeaponId, visit: Visit) => {
  const { pair, name, evolution } = weapons[weapon]
  return create('div', 'm-recipe glass glass-cut',
    create('h4', '', 'The secret'),
    create('p', '',
      link(name, `weapons.${weapon}`, visit), ' at its highest level, with ', link(passives[pair].name, `relics.${pair}`, visit), ', becomes ',
      link(evolution.name, `evolutions.${weapon}`, visit), '.',
    ),
  )
}

const weaponLevels = (weapon: WeaponId) => {
  const texts = [weapons[weapon].introduction, ...weapons[weapon].upgrades.map((upgrade) => upgrade.text)]
  return create('ol', 'm-levels', ...texts.map((text) => create('li', '', text)))
}

const relicLevels = (id: ItemId) =>
  create('p', 'm-note', `${levelsOf(id)} levels. Each one adds the same again.`)

const detailsOf = ({ id, isEvolved }: CodexEntry, visit: Visit): Node[] => {
  if (isEvolved) return [recipe(id as WeaponId, visit)]
  if (isWeapon(id)) return [weaponLevels(id), ...(hasEvolutionBeenFound(id) ? [recipe(id, visit)] : [create('p', 'm-note', 'Its final form is not yet written.')])]
  const partner = partnerOf(id) as WeaponId
  return [relicLevels(id), ...(hasEvolutionBeenFound(partner) ? [recipe(partner, visit)] : [])]
}

const kindOf = ({ chapter }: CodexEntry) => ({ weapons: 'Weapon', evolutions: 'Divine weapon', relics: 'Relic' })[chapter]

const describeLock = (entry: CodexEntry) => {
  const deed = lockedDeedOf(entry)
  return deed ? [create('div', 'm-recipe glass glass-cut', create('h4', '', 'Locked'), create('p', '', deed))] : []
}

const unwritten = (entry: CodexEntry) => [
  create('h3', 'm-name', '???'),
  create('p', 'm-kind', kindOf(entry)),
  create('p', 'm-description', 'This window is still dark. Find it on the road and light will come through.'),
  ...describeLock(entry),
  create('div', 'm-scrawl', ...Array.from({ length: 7 }, () => create('i', ''))),
]

export const writeEntry = (entry: CodexEntry, visit: Visit): Node[] => {
  if (!isFound(entry)) return unwritten(entry)
  const { id, isEvolved } = entry
  const description = isEvolved ? weapons[id as WeaponId].evolution.description : appearance(id).introduction
  return [
    create('h3', 'm-name', nameOf(entry)),
    create('p', 'm-kind', createRune(appearance(id).rune), kindOf(entry)),
    create('p', 'm-description', description),
    ...detailsOf(entry, visit),
  ]
}
