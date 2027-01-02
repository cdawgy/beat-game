import { createBattle, createBot, createPlayer, currentRealm, livingBosses, movePlayer, seedRandom, settle, step, updateBattle } from './common'
import { everyLevel } from 'SRC/world/levels'
// How often each boss calls each of its attacks in one fight and with how many notes, above and below half its health.
export const main = ([only, oneRealm]: string[]) => {
  for (const level of (everyLevel as any[]).filter(({ id }) => !only || id === only)) for (let realm = 0; realm < 5; realm++) if (!oneRealm || realm === Number(oneRealm) - 1) {
    for (const share of [0.9, 0.45]) {
      for (let seed = 0; seed < 4; seed++) {
        const calls = new Map<string, number[]>()
        seedRandom(seed * 31 + realm)
        const player = createPlayer(); let bar = 0.3 + seed * 2, attack: any
        const battle: any = createBattle(bar, player, { levelId: level.id, realmIndex: realm, isAtBoss: true, seed: `TURNS${seed}` } as any)
        const perSecond = (currentRealm(battle) as any).set.tempo.boss / 240, bot = createBot(0.35)
        for (let t = 0; t < 80; t += step) {
          bar += step * perSecond
          movePlayer(player, battle, bot(battle, player, bar, perSecond, t), step)
          updateBattle(battle, player, bar, step)
          const [boss] = livingBosses(battle) as any[]
          for (const each of livingBosses(battle) as any[]) each.health = each.fullHealth * share
if (boss && boss.attack !== attack) {
            attack = boss.attack
            if (attack) calls.set(attack.move, [...(calls.get(attack.move) ?? []), attack])
          }
          battle.health = battle.fullHealth; battle.outcome = 'undecided'
          settle(battle)
        }
        console.log(level.realms[realm].boss, share > 0.5 ? 'above' : 'below', seed, [...calls].sort().map(([move, all]: any) => `${move} ${all.length}x${(all.reduce((sum: number, { notes }: any) => sum + notes.length, 0) / all.length).toFixed(1)}`).join(', '))
      }
    }
  }
}
