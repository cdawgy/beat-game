import { bossKinds } from '../../bosses/bossList'
import { bossLooks, creatureOf } from '../../scene/creatures/catalogue'
import { looks } from '../../scene/looks'
import { enemiesOf, isCaller, isLarge, nameOfEnemy } from '../../world/creatures'
import { everyRealm, type Realm } from '../../world/realms'
import type { BossKind, EnemyRole } from '../../world/state'
import { createCreatureExhibit } from './creatureExhibit'
import type { Entry } from './types'

const enemySounds = ({ id }: Realm, role: EnemyRole) => {
  const rhythm = isCaller(role) ? [`enemy.${id}.${role}Call`, `enemy.${id}.${role}Answer`] : []
  return [...rhythm, 'enemy.hit', 'enemy.critical', isLarge({ kind: role }) ? 'enemy.deathLarge' : 'enemy.death']
}

const fileOf = ({ id }: Realm, role: EnemyRole) => (looks[id].creatures?.[role] ? `src/scene/creatures/models/${id}.ts` : `src/enemies/${role}/look.ts`)

const realmEnemies = (realm: Realm): Entry[] =>
  enemiesOf(realm).map((role) => ({
    id: `enemy.${realm.id}.${role}`,
    name: nameOfEnemy(realm, role),
    group: `Enemies: ${realm.name}`,
    kind: 'enemy',
    sourceFile: fileOf(realm, role),
    soundIds: enemySounds(realm, role),
    states: ['moving', 'windingUp', 'dashing', 'hit', 'elite'],
    realm,
    make: () => createCreatureExhibit(role, creatureOf(realm.id, role), false),
  }))

const bossEntry = (kind: BossKind): Entry => {
  const realm = everyRealm.find(({ boss }) => boss === kind)
  return {
    id: `boss.${kind}`,
    name: realm?.bossName ?? kind,
    group: 'Bosses',
    kind: 'boss',
    sourceFile: `src/bosses/${kind}/look.ts`,
    soundIds: [`boss.${kind}.Call`, `boss.${kind}.Answer`, 'enemy.hit', 'enemy.critical', 'boss.death'],
    states: ['moving', 'windingUp', 'dashing', 'hit'],
    realm,
    make: () => createCreatureExhibit(kind, bossLooks[kind], true),
  }
}

export const enemyEntries = () => everyRealm.flatMap(realmEnemies)
export const bossEntries = () => bossKinds.map(bossEntry)
