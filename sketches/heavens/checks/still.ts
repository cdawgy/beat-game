import { play, seeds, still } from './sim'
export const main = ([from = '0', to = '40', hero = 'wanderer']: string[]) => {
  let slowest = 0, bad = 0, hanging = 0, dead = 0, golden = 0; const all: number[] = [], aways: number[] = [], rooms: number[] = [], wrong: string[] = []
  for (const [n, seed] of seeds.slice(+from, +to).entries()) {
    const sim = play(seed, n + 1, still, { hero, seconds: 178 })
    slowest = Math.max(slowest, sim.slowest); all.push(...sim.times); bad += sim.spawnedBadly; hanging += sim.leftHanging; dead += sim.waves.reduce((s, w) => s + w.dead, 0); golden += sim.waves.some((w) => w.golden) ? 1 : 0
    aways.push(...sim.falls.map((f) => f.away)); rooms.push(...sim.falls.map((f) => f.room))
    const perIsland = [0, 1, 2].map((i) => sim.falls.filter((f) => Math.ceil(f.wave / 8) === i + 1).length).join()
    if (perIsland !== '1,1,1' || sim.falls.some((f) => f.lost !== 20 || f.room < 2) || sim.waves.length !== 24) wrong.push(`${seed} ${perIsland} waves ${sim.waves.length} ${JSON.stringify(sim.falls.map(({ wave, room, due, lost, away }) => [wave, room, due, lost, away]))}`)
    if (n === 0) console.log(seed, sim.waves.map((w) => `${w.wave}@${w.bar.toFixed(2)}:${w.dead}`).join(' '), JSON.stringify(sim.falls.map(({ wave, room, due, lost, away }) => ({ wave, room, due, lost, away }))), 'kills', sim.battle.kills, 'level', sim.battle.level, 'complete', sim.battle.quest.isComplete, JSON.stringify(sim.battle.climb))
  }
  all.sort((a, b) => b - a)
  console.log({ hero, wrong, slowest, next: all.slice(1, 6).map((x) => +x.toFixed(1)), spawnedOnDoomed: bad, leftHanging: hanging, deadInWaves: dead, runsWithGolden: golden, furthestMove: Math.max(...aways), leastRoom: Math.min(...rooms) })
}
