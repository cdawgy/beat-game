import { createBattle, createBot, createPlayer, currentRealm, movePlayer, seedRandom, settle, step, updateBattle } from './common'
const run = (levelId: string, realmIndex: number, seed: number) => {
  seedRandom(seed * 977 + realmIndex * 13)
  const player = createPlayer(); let bar = 0.3 + seed % 7
  const battle: any = createBattle(bar, player, { levelId, realmIndex, isAtBoss: true, seed: `BOSS${seed}` } as any)
  const perSecond = (currentRealm(battle) as any).set.tempo.boss / 240, bot = createBot(0.35)
  for (let t = 0; t < 300; t += step) { bar += step * perSecond; movePlayer(player, battle, bot(battle, player, bar, perSecond, t), step); updateBattle(battle, player, bar, step); if (battle.stage === 'bossDefeated' || battle.outcome === 'victorious') return 1; if (battle.outcome === 'defeated') return 0; settle(battle) }
  return 0
}
export const main = ([level, realm, from = '0']: string[]) => { let won = 0; for (let s = Number(from); s < Number(from) + 40; s++) won += run(level, Number(realm) - 1, s); console.log(level, realm, won, 'of 40') }
