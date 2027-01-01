import { createEnemy, enemiesOf } from '../creatures'
import { mapOf } from '../mapOf'
import { distanceBetween } from '../maths'
import { currentRealm, threatMinutes } from '../progress'
import type { Battle, Enemy } from '../state'
import type { Captive } from '../captive'
import { keepOnLand } from '../walking'
import type { Rescue } from './rescue'
import { isBeside } from './waiting'

const wakingReach = 22
const bodyRadius = 1

const sendKeeper = (battle: Battle, { cell }: Captive): Enemy => {
  const realm = currentRealm(battle)
  const kind = enemiesOf(realm).includes('crusher') ? 'crusher' : 'charger'
  const position = { ...cell.wall }
  keepOnLand(mapOf(battle), position, bodyRadius)
  const health = realm.miniBossHealth
  const keeper = { ...createEnemy(kind, position, threatMinutes(battle)), isElite: true, home: { ...cell.centre }, health, fullHealth: health }
  battle.enemies.push(keeper)
  return keeper
}

export const keeper: Rescue = {
  place: 'openGround',
  begin: () => ({ kind: 'keeper', keeper: null, hasKey: false }),
  advance: (moment) => {
    const { battle, captive, player } = moment
    const { task } = captive
    if (task.kind !== 'keeper') return false
    if (!task.keeper && battle.stage === 'travelling' && distanceBetween(player.position, captive.cell.centre) < wakingReach) task.keeper = sendKeeper(battle, captive)
    if (task.keeper && task.keeper.health <= 0) task.hasKey = true
    captive.share = task.hasKey ? 0.5 : 0
    return task.hasKey && isBeside(moment)
  },
  tally: ({ task }) => {
    if (task.kind !== 'keeper' || !task.keeper) return ''
    return task.hasKey ? 'You have the key' : `Doorman ${Math.ceil((task.keeper.health / task.keeper.fullHealth) * 100)}%`
  },
}
