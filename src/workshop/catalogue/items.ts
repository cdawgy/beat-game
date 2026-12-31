import { buildItemModel } from '../../scene/items/itemModels'
import { animateModel } from '../../scene/items/model'
import { passiveIds, passives, weaponIds, weapons, type ItemId, type WeaponId } from '../../world/arsenal'
import { exhibitOf } from './frames'
import type { Entry } from './types'

const hoverHeight = 1.4

const createItemExhibit = (id: ItemId, isEvolved: boolean) => {
  const model = buildItemModel(id, isEvolved)
  model.position.y = hoverHeight
  return exhibitOf([model], ({ elapsed }) => animateModel(model, elapsed))
}

const itemEntry = (id: ItemId, name: string, group: string, isEvolved: boolean, file: string, soundIds: string[]): Entry => ({
  id: `${isEvolved ? 'divine' : 'item'}.${id}`,
  name,
  group,
  kind: group === 'Items' ? 'item' : 'weapon',
  sourceFile: `src/${file}.ts`,
  soundIds,
  states: [],
  make: () => createItemExhibit(id, isEvolved),
})

export const itemEntries = (): Entry[] => {
  const sounds = (id: WeaponId) => [`weapon.${id}.hit`, `weapon.${id}.bar`]
  return [
    ...weaponIds.map((id) => itemEntry(id, weapons[id].name, 'Weapons', false, `weapons/${id}/model`, sounds(id))),
    ...weaponIds.map((id) => itemEntry(id, weapons[id].evolution.name, 'Evolved weapons', true, `weapons/${id}/model`, [...sounds(id), 'hero.evolution'])),
    ...passiveIds.map((id) => itemEntry(id, passives[id].name, 'Items', false, `relics/${id}/look`, ['hero.levelUp'])),
  ]
}
