import { bosses } from '../../bosses/bossList'
import { currentProfile } from '../../profile/profile'
import { bossLooks, creatureOf } from '../../scene/creatures/catalogue'
import type { Creature } from '../../scene/creatures/creature'
import { enemiesOf, enemyTypes, nameOfEnemy } from '../../world/creatures'
import { shownRealms } from '../../world/levels'
import type { Realm } from '../../world/realms'

export type BestiaryEntry = { key: string; name: string; realm: Realm; role: string; attack: string; creature: Creature; isBoss: boolean }

const entriesOf = (realm: Realm): BestiaryEntry[] => [
  ...enemiesOf(realm).map((role) => ({
    key: `${realm.id}.${role}`, name: nameOfEnemy(realm, role), realm, role: enemyTypes[role].title, attack: enemyTypes[role].description, creature: creatureOf(realm.id, role), isBoss: false,
  })),
  { key: realm.boss, name: realm.bossName, realm, role: 'Realm boss', attack: bosses[realm.boss].description, creature: bossLooks[realm.boss], isBoss: true },
]

export const bestiaryEntries = shownRealms.flatMap(entriesOf)

export const slainCount = ({ key }: BestiaryEntry) => currentProfile().slain[key] ?? 0

export const foundInBestiary = () => [bestiaryEntries.filter(slainCount).length, bestiaryEntries.length]
