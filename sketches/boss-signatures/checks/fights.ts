import { createBattle, createBot, createCircler, isInside, createPlayer, currentRealm, livingBosses, movePlayer, seedRandom, settle, step, updateBattle } from './common'
const mostSeconds = 400
const fight = (levelId: string, realmIndex: number, seed: number, reaction: number, isMortal = false) => {
  seedRandom(seed * 977 + realmIndex * 13)
  const player = createPlayer()
  let bar = 0.3 + seed % 7
  const battle: any = createBattle(bar, player, { levelId, realmIndex, isAtBoss: true, seed: `BOSS${seed}` } as any)
  const perSecond = (currentRealm(battle) as any).set.tempo.boss / 240
  const bot = reaction < 0 ? createCircler() : createBot(reaction)
  let t = 0, began = 0, damage = 0, hits = 0, turnedAt = 0, struck = 0, struckDamage = 0
  const moves = new Map<string, number>()
  for (; t < mostSeconds; t += step) {
    bar += step * perSecond
    movePlayer(player, battle, bot(battle, player, bar, perSecond, t), step)
    const before = battle.health
    const events = updateBattle(battle, player, bar, step)
    if (battle.stage === 'fightingBoss' && !began) began = t
    if (battle.stage === 'fightingBoss' && events.damageTaken) { damage += events.damageTaken; hits++; const byStrike = events.landed.some((s: any) => s.kind && s.effect !== 'shot' && isInside(s, player.position)) || events.damageTaken > (battle.__touch ?? 1e9); if (byStrike) { struck++; struckDamage += events.damageTaken }; const key = byStrike ? (livingBosses(battle)[0] as any)?.attack?.move ?? 'strike' : 'touch'; moves.set(key, (moves.get(key) ?? 0) + 1) }
    if (!turnedAt && (livingBosses(battle)[0] as any)?.turnedAtBar !== undefined) turnedAt = t
    if (battle.stage === 'bossDefeated' || battle.realmIndex !== realmIndex || battle.outcome === 'victorious') return { seconds: t - began, damage, hits, struck, won: true, moves, turnedAfter: turnedAt ? turnedAt - began : 0 }
    if (battle.outcome === 'defeated') { if (isMortal) return { seconds: t - began, damage, hits, struck, won: false, moves, turnedAfter: 0 }; battle.outcome = 'undecided' }
    if (!isMortal) battle.health = battle.fullHealth
    settle(battle)
  }
  return { seconds: t - began, damage, hits, struck, won: false, moves, turnedAfter: 0 }
}
const mean = (list: number[]) => list.reduce((a, b) => a + b, 0) / list.length
export const main = ([levelId, realms, count, reaction = '0.35', from = '0']: string[]) => {
  for (const realm of realms.split(',')) {
    const runs = Array.from({ length: Number(count) }, (_, i) => fight(levelId, Number(realm) - 1, i + Number(from), Number(reaction)))
    const moves = new Map<string, number>(); runs.forEach((r) => r.moves.forEach((n, k) => moves.set(k, (moves.get(k) ?? 0) + n)))
    const secs = mean(runs.map((r) => r.seconds))
    console.log(JSON.stringify({ levelId, realm, won: runs.filter((r) => r.won).length, seconds: +secs.toFixed(1), damagePerMinute: +(mean(runs.map((r) => r.damage)) / secs * 60).toFixed(1), hitsPerMinute: +(mean(runs.map((r) => r.hits)) / secs * 60).toFixed(2), struckPerMinute: +(mean(runs.map((r) => r.struck)) / secs * 60).toFixed(2), turnedAfter: +mean(runs.map((r) => r.turnedAfter)).toFixed(1), moves: Object.fromEntries([...moves].map(([k, n]) => [k, +(n / runs.length).toFixed(2)])) }))
  }
}
