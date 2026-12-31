import { createHash } from 'node:crypto'
import { drawUpgradeChoices } from 'SRC/world/arsenal'
import { createBattle, hasChestWaiting, openEnhancement, takeUpgrade, updateBattle } from 'SRC/world/battle'
import { createPlayer, movePlayer } from 'SRC/world/player'

const step = 1 / 40
const secondsEach = 75
const barsPerSecond = 0.55

const seedRandom = (seed: number) => {
  let state = seed
  Math.random = () => {
    state = (state + 0x6d2b79f5) | 0
    let mixed = Math.imul(state ^ (state >>> 15), 1 | state)
    mixed = (mixed + Math.imul(mixed ^ (mixed >>> 7), 61 | mixed)) ^ mixed
    return ((mixed ^ (mixed >>> 14)) >>> 0) / 4294967296
  }
}

const portraitOf = (battle: any, player: any) => [
  player.position, battle.health, battle.kills, battle.level, battle.gold, battle.stage, battle.quest.stepsDone, battle.loadout,
  battle.enemies.map(({ kind, position, health }: any) => [kind, position, health]),
  battle.strikes.map(({ kind, centre, hitBar }: any) => [kind, centre, hitBar]),
  battle.pickups.map(({ kind, position }: any) => [kind, position]),
]

const fight = (realmIndex: number, isAtBoss: boolean) => {
  seedRandom(realmIndex * 7 + (isAtBoss ? 3 : 1))
  const player = createPlayer()
  const battle: any = createBattle(0.3, player, { levelId: 'dragonRoad', realmIndex, isAtBoss, seed: `ROAD${realmIndex}` } as any)
  const portraits: unknown[] = []
  for (let turn = 0; turn < secondsEach / step; turn++) {
    const angle = turn / 160
    movePlayer(player, battle, isAtBoss && battle.stage === 'travelling' ? { x: 0, z: -1 } : { x: Math.sin(angle), z: Math.cos(angle) }, step)
    updateBattle(battle, player, 0.3 + (turn + 1) * step * barsPerSecond, step)
    battle.health = battle.fullHealth
    if (battle.outcome === 'defeated') battle.outcome = 'undecided'
    while (hasChestWaiting(battle)) openEnhancement(battle)
    while (battle.levelUpsWaiting) takeUpgrade(battle, drawUpgradeChoices(battle.loadout, battle.unlocked)[0] ?? 'rest')
    if (turn % 200 === 199) portraits.push(portraitOf(battle, player))
  }
  return `${createHash('sha1').update(JSON.stringify(portraits)).digest('hex')} ${battle.stage} ${battle.kills} slain`
}

export const main = ([realm]: string[]) => {
  for (const realmIndex of realm ? [Number(realm) - 1] : [0, 1, 2, 3, 4]) {
    for (const isAtBoss of [false, true]) console.log(`realm ${realmIndex + 1}${isAtBoss ? ' boss' : ''}: ${fight(realmIndex, isAtBoss)}`)
  }
}
