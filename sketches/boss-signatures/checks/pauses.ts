import { createBattle, createBot, createPlayer, currentRealm, livingBosses, movePlayer, seedRandom, settle, step, updateBattle } from './common'
import { waitOutPause } from 'SRC/world/battle'
import { everyLevel } from 'SRC/world/levels'
const notesOf = (attack: any): any[] => (attack ? [...attack.notes, ...notesOf(attack.unfinished)] : [])
export const main = ([only, oneRealm]: string[]) => {
  let landed = 0, wrong = 0, far = 0, turned = 0, rides = 0
  for (const level of (everyLevel as any[]).filter(({ id }) => !only || id === only)) for (let realm = 0; realm < 5; realm++) if (!oneRealm || realm === Number(oneRealm) - 1) for (let seed = 0; seed < 4; seed++) {
    seedRandom(seed * 31 + realm)
    const player = createPlayer(); let bar = 0.3
    const battle: any = createBattle(bar, player, { levelId: level.id, realmIndex: realm, isAtBoss: true, seed: `PAUSE${seed}` } as any)
    const perSecond = (currentRealm(battle) as any).set.tempo.boss / 240, bot = createBot(0.35)
    for (let t = 0; t < 120; t += step) {
      bar += step * perSecond
      if (Math.random() < 0.004) { bar += Math.random() * 5; waitOutPause(battle, bar); bar += step * perSecond }
      movePlayer(player, battle, bot(battle, player, bar, perSecond, t), step)
      const events = updateBattle(battle, player, bar, step)
      for (const s of events.landed) if (s.source?.attack) { landed++; if (!notesOf(s.source.attack).some((n: any) => Math.abs(n.callBar + 1 - s.hitBar) < 1e-6)) wrong++ }
      for (const b of livingBosses(battle) as any[]) { if (b.ride) rides++; if (!Number.isFinite(b.position.x + b.position.z) || Math.hypot(b.position.x - (battle.__a ??= { ...b.position }).x, b.position.z - battle.__a.z) > 90) far++ }
      if (events.bossesTurned.length) turned++
      battle.health = battle.fullHealth; if (battle.outcome === 'defeated') battle.outcome = 'undecided'
      settle(battle)
      if (battle.stage === 'bossDefeated' || battle.outcome === 'victorious') break
    }
  }
  console.log({ landed, wrong, far, turned, ridingSteps: rides })
}
