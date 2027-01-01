import { createBattle, createBot, createPlayer, currentRealm, livingBosses, movePlayer, seedRandom, settle, step, updateBattle } from './common'
import { everyLevel } from 'SRC/world/levels'
// How often each boss calls each of its attacks, above and below half its health. An attack that is missing never comes.
export const main = ([only]: string[]) => {
  for (const level of (everyLevel as any[]).slice(0, 3).filter(({ id }) => !only || id === only)) for (let realm = 0; realm < 5; realm++) {
    for (const share of [0.9, 0.45]) {
      const calls = new Map<string, number>()
      for (let seed = 0; seed < 3; seed++) {
        seedRandom(seed * 31 + realm)
        const player = createPlayer(); let bar = 0.3 + seed * 2, last: any
        const battle: any = createBattle(bar, player, { levelId: level.id, realmIndex: realm, isAtBoss: true, seed: `TURNS${seed}` } as any)
        const perSecond = (currentRealm(battle) as any).set.tempo.boss / 240, bot = createBot(0.35)
        for (let t = 0; t < 80; t += step) {
          bar += step * perSecond
          movePlayer(player, battle, bot(battle, player, bar, perSecond, t), step)
          updateBattle(battle, player, bar, step)
          const [boss] = livingBosses(battle) as any[]
          for (const each of livingBosses(battle) as any[]) each.health = each.fullHealth * share
          if (boss?.attack && boss.attack.startBar !== last) { last = boss.attack.startBar; calls.set(boss.attack.move, (calls.get(boss.attack.move) ?? 0) + 1) }
          battle.health = battle.fullHealth; battle.outcome = 'undecided'
          settle(battle)
        }
      }
      console.log(level.realms[realm].boss, share > 0.5 ? 'above' : 'below', [...calls].sort().map(([move, count]) => `${move} ${count}`).join(', '))
    }
  }
}
