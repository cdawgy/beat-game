import { createBattle, createBot, createPlayer, currentRealm, mapOf, movePlayer, seedRandom, settle, step, updateBattle } from './common'
import { everyLevel } from 'SRC/world/levels'
// How far a boss stands from the start of its lane when it sets off on a dash.
export const main = ([only, oneRealm]: string[]) => {
  for (const level of (everyLevel as any[]).filter(({ id }) => !only || id === only)) for (let realm = 0; realm < 5; realm++) if (!oneRealm || realm === Number(oneRealm) - 1) {
    const gaps: number[] = []
    for (let seed = 0; seed < 4; seed++) {
      seedRandom(seed * 31 + realm)
      const player = createPlayer(); let bar = 0.3
      const battle: any = createBattle(bar, player, { levelId: level.id, realmIndex: realm, isAtBoss: true, seed: `LANE${seed}` } as any)
      const perSecond = (currentRealm(battle) as any).set.tempo.boss / 240, bot = createBot(0.35)
      for (let t = 0; t < 70; t += step) {
        bar += step * perSecond
        movePlayer(player, battle, bot(battle, player, bar, perSecond, t), step)
        const was = battle.enemies.find((e: any) => e.attack)?.dash?.distanceLeft ?? 0, { arena } = mapOf(battle)
        const stood = new Map(battle.enemies.map((e: any) => [e, { ...e.position }]))
        const gapOf = (s: any) => { const at: any = stood.get(s.source) ?? s.source.position; return Math.hypot(at.x - s.centre.x, at.z - s.centre.z) }
        for (const s of updateBattle(battle, player, bar, step).landed as any[]) if (s.effect === 'dash' && s.source?.attack) (process.env.SHOW && gapOf(s) > 3 && console.log(bar.toFixed(2), 'gap', gapOf(s).toFixed(1), 'still dashing', was.toFixed(1), 'from centre', Math.hypot(s.source.position.x - arena.position.x, s.source.position.z - arena.position.z).toFixed(1), 'lane from centre', Math.hypot(s.centre.x - arena.position.x, s.centre.z - arena.position.z).toFixed(1), 'radius', arena.radius, JSON.stringify(battle.rhythms.boss))), gaps.push(gapOf(s))
        battle.health = battle.fullHealth; if (battle.outcome === 'defeated') battle.outcome = 'undecided'
        settle(battle)
        if (battle.stage === 'bossDefeated' || battle.outcome === 'victorious') break
      }
    }
    if (gaps.length) console.log(level.id, realm + 1, level.realms[realm].boss, 'dashes', gaps.length, 'mean gap', (gaps.reduce((a, b) => a + b, 0) / gaps.length).toFixed(1), 'over 3:', gaps.filter((gap) => gap > 3).length)
  }
}
