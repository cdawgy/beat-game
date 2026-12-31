import { isBoss, traits } from '../creatures'
import { heroOf } from '../heroes'
import { canHover } from '../hovering'
import { mapOf } from '../mapOf'
import type { Point } from '../maths'
import type { Battle, Enemy } from '../state'
import { paceAt } from '../walking'
import { isFlooded } from './water'

const floodPace = 0.5

const paceInFlood = (battle: Battle, point: Point) => (isFlooded(battle, point) ? floodPace / paceAt(mapOf(battle), point) : 1)

export const playerPace = (battle: Battle, point: Point) => (canHover(battle) || heroOf(battle).seaLegs ? 1 : paceInFlood(battle, point))

export const enemyPace = (battle: Battle, enemy: Enemy) => (traits[enemy.kind].flies || isBoss(enemy) ? 1 : paceInFlood(battle, enemy.position))
