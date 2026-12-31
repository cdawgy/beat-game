import { soundList } from '../sound/soundList'
import { bossEntries, enemyEntries } from './creatures'
import { effectEntries } from './effects'
import { heroEntries } from './hero'
import { hiddenCellEntries } from './hiddenCell'
import { itemEntries } from './items'
import { landmarkEntries } from './landmarks'
import { lightPresets } from './lights'
import { propEntries } from './props'
import type { Entry } from './types'

const soundEntries = (): Entry[] =>
  soundList.map(({ id, name, group, sourceFile }) => ({
    id: `sound.${id}`,
    name,
    group: `Sounds: ${group}`,
    kind: 'sound',
    sourceFile,
    soundIds: [id],
    states: [],
  }))

const byGroup = (entries: Entry[]) => {
  const groups = [...new Set(entries.map((entry) => entry.group))]
  return entries.sort((first, second) => groups.indexOf(first.group) - groups.indexOf(second.group))
}

export const buildCatalogue = () => ({
  entries: [
    ...heroEntries(),
    ...itemEntries(),
    ...enemyEntries(),
    ...bossEntries(),
    ...effectEntries(),
    ...byGroup([...landmarkEntries(), ...hiddenCellEntries(), ...propEntries()]),
    ...soundEntries(),
  ],
  sounds: soundList,
  presets: lightPresets(),
})

export type Catalogue = ReturnType<typeof buildCatalogue>
