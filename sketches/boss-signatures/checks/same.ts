import { createHash } from 'node:crypto'
import { createBattle, createPlayer, currentRealm, movePlayer, seedRandom, settle, step, updateBattle } from './common'
import { everyLevel } from 'SRC/world/levels'
import { createBot } from './common'
const reworked = new Set((process.env.SKIP ?? '').split(',').filter(Boolean))
const run = (levelId: string, realmIndex: number, isAtBoss: boolean) => {
  seedRandom(realmIndex * 7 + (isAtBoss ? 3 : 1))
  const player = createPlayer()
  let bar = 0.3
  const battle: any = createBattle(bar, player, { levelId, realmIndex, isAtBoss, seed: `SAME${realmIndex}` } as any)
  const perSecond = (currentRealm(battle) as any).set.tempo.start / 240
  const hash = createHash('sha1'), bot = createBot(0.35)
  for (let turn = 0; turn < 80 / step; turn++) {
    bar += step * perSecond
    const angle = turn / 160
    movePlayer(player, battle, isAtBoss ? bot(battle, player, bar, perSecond, turn * step) : { x: Math.sin(angle), z: Math.cos(angle) }, step)
    const events = updateBattle(battle, player, bar, step)
    battle.health = battle.fullHealth
    if (battle.outcome === 'defeated') battle.outcome = 'undecided'
    settle(battle)
    hash.update(JSON.stringify([{ ...events, bossTurned: undefined, bossesTurned: undefined }, player, battle.enemies.map((e: any) => [e.kind, e.position, e.health, e.facing]), battle.enemyShots, battle.pickups, battle.stage, battle.gold]))
    if (battle.realmIndex !== realmIndex || battle.outcome === 'victorious') break
  }
  return hash.digest('hex').slice(0, 16)
}
export const main = (only: string[]) => {
  for (const level of (everyLevel as any[]).filter(({ id }) => !only.length || only.includes(id))) level.realms.forEach((realm: any, index: number) => {
    if (process.env.REALM && index !== Number(process.env.REALM) - 1) return
    for (const isAtBoss of [false, true]) if (!(isAtBoss && reworked.has(realm.boss))) console.log(`${level.id} ${index + 1} ${isAtBoss ? realm.boss : 'travel'} ${run(level.id, index, isAtBoss)}`)
  })
}
