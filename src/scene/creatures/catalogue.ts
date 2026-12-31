import { bossKinds } from '../../bosses/bossList'
import { enemyRoles } from '../../enemies/enemyList'
import { piecesOf } from '../../pieces'
import type { RealmId } from '../../world/realms'
import type { EnemyKind, EnemyRole } from '../../world/state'
import { looks } from '../looks'
import type { Creature } from './creature'

const enemyLooks = piecesOf(enemyRoles, import.meta.glob<Creature>('../../enemies/*/look.ts', { eager: true, import: 'look' }))
export const bossLooks = piecesOf(bossKinds, import.meta.glob<Creature>('../../bosses/*/look.ts', { eager: true, import: 'look' }))

export const creatureOf = (realm: RealmId, role: EnemyRole): Creature => looks[realm].creatures?.[role] ?? enemyLooks[role]
export const usualLooks: Record<EnemyKind, Creature> = { ...enemyLooks, ...bossLooks }
