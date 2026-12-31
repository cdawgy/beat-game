import { charger } from './charger/rules'
import { crusher } from './crusher/rules'
import { drifter } from './drifter/rules'
import { footman } from './footman/rules'
import { shooter } from './shooter/rules'
import { swarmling } from './swarmling/rules'
import type { Caller } from './enemyType'

export const enemies = { swarmling, footman, charger, shooter, crusher, drifter }
export type EnemyRole = keyof typeof enemies
export type CallerRole = { [Role in EnemyRole]: (typeof enemies)[Role] extends Caller ? Role : never }[EnemyRole]
export const enemyRoles = Object.keys(enemies) as EnemyRole[]
