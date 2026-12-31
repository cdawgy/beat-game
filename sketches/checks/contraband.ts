import { createBattle, hasChestWaiting, openEnhancement, takeUpgrade, updateBattle, waitOutPause } from 'SRC/world/battle'
import { createPlayer, movePlayer } from 'SRC/world/player'
import { drawUpgradeChoices } from 'SRC/world/arsenal'
import { kindAt, mapOf, roomAt } from 'SRC/world/mapOf'
import { describeQuest } from 'SRC/world/quests/questStory'
import { questTargets } from 'SRC/world/quests/questTargets'
import { createFlowField, headingToGoal } from 'SRC/world/flowField'
import { livingBosses } from 'SRC/world/creatures'
import { contraband } from 'SRC/world/twists/contraband/contraband'
import { isAwaited, stageOf } from 'SRC/world/twists/contraband/cycle'
import { pickupReach } from 'SRC/world/twists/contraband/songs'

const step = 1 / 30
const tempos = [110, 128, 136, 149, 163]
const names = ['Zinc Yard', 'Fern Terraces', 'Bass Caves', 'Painted Fort', 'Chequered Gate']

const seedRandom = (state: number) => { Math.random = () => { state = (state + 0x6d2b79f5) | 0; let m = Math.imul(state ^ (state >>> 15), 1 | state); m = (m + Math.imul(m ^ (m >>> 7), 61 | m)) ^ m; return ((m ^ (m >>> 14)) >>> 0) / 4294967296 } }
const faults: Record<string, number> = {}
const flag = (what: string) => (faults[what] = (faults[what] ?? 0) + 1)

let advanceTimes: number[] = []
const advance = contraband.advance
contraband.advance = (moment) => {
  const at = performance.now()
  advance(moment)
  advanceTimes.push(performance.now() - at)
}

type Options = { hero?: string; isAtBoss?: boolean; seconds?: number; goAt?: number; isPausing?: boolean; isIdle?: boolean; carries?: number }

const run = (seed: string, realmIndex: number, { hero = 'wanderer', isAtBoss = false, seconds = 420, goAt = 15, isPausing = false, isIdle = false, carries = 20 }: Options = {}) => {
  seedRandom(seed.length * 977 + realmIndex * 31 + Number(seed.slice(-1)))
  const player = createPlayer()
  let bar = Math.random() * 3
  const battle: any = createBattle(bar, player, { levelId: 'smugglersRun', realmIndex, isAtBoss, seed, hero } as any)
  const barsPerSecond = tempos[realmIndex] / 240
  const out: any = { done: null as number | null, deliveries: [] as number[], gathered: 0, scattered: 0, stolen: 0, fired: 0, pocketed: 0, lamps: 0, hurt: 0, hits: 0, peak: 0, fell: null as number | null, hints: new Set<string>(), tallies: new Set<string>(), searchers: 0, stepsAt: [] as number[], moodKinds: new Set<string>(), far: [] as string[] }
  let field: any, fieldFor = '', paused = false, shownLamps: any, bossStart: number | null = null, stuckFrom = { ...player.position }, stuckFor = 0, farthest = 0

  const walkTo = (goal: { x: number; z: number }, close = 2) => {
    const map = mapOf(battle)
    const away = Math.hypot(goal.x - player.position.x, goal.z - player.position.z)
    if (away < close) return { x: 0, z: 0 }
    const key = `${Math.round(goal.x / 4)},${Math.round(goal.z / 4)}`
    if (key !== fieldFor || field.map !== map) { field = createFlowField(map, goal, 240); fieldFor = key }
    return headingToGoal(field, player.position, goal)
  }

  for (let t = 0; t < seconds; t += step) {
    const state = battle.twist
    const map = mapOf(battle)
    const isFight = battle.stage === 'fightingBoss'
    const live = state.lamps.filter((lamp: any) => isAwaited(lamp, state.clock.bar))
    const distanceTo = (point: any) => Math.hypot(point.x - player.position.x, point.z - player.position.z)
    const lamp = [...live].sort((a: any, b: any) => distanceTo(a.position) - distanceTo(b.position))[0]
    const song = state.songs.filter((each: any) => each.readyBar <= bar && distanceTo(each.position) < 45).sort((a: any, b: any) => distanceTo(a.position) - distanceTo(b.position))[0]
    const centre = isFight ? map.arena.position : player.position
    const circling = () => {
      const wanted = isFight ? { x: centre.x + Math.sin(t * 0.8) * 14, z: centre.z + Math.cos(t * 0.8) * 14 } : { x: player.position.x + Math.sin(t * 0.7) * 5, z: player.position.z + Math.cos(t * 0.7) * 5 }
      const away = distanceTo(wanted) || 1
      return { x: (wanted.x - player.position.x) / away, z: (wanted.z - player.position.z) / away }
    }
    let direction = { x: 0, z: 0 }
    if (isIdle) direction = circling()
    else if (battle.quest.isComplete && !isFight && battle.stage === 'travelling') direction = walkTo(player.position.z > map.corridorEntrance.z - 3 ? { x: map.corridorEntrance.x, z: map.corridorEntrance.z - 8 } : map.arena.position, 3)
    else if (lamp && state.sack >= goAt) direction = stageOf(lamp, state.clock.bar) === 'burning' || distanceTo(lamp.position) > 9 ? walkTo(lamp.position, 1.5) : circling()
    else if (song && state.sack < (goAt <= 4 ? goAt : 20) && distanceTo(song.position) > pickupReach - 1) direction = isFight || distanceTo(song.position) < 8 ? walkTo(song.position, 1) : walkTo(song.position, 2)
    else direction = circling()

    bar += barsPerSecond * step
    if (isPausing && !paused && state.sack > 5 && state.lamps.length) { paused = true; const before = JSON.stringify([state.clock.bar, state.songs.map((s: any) => +(s.fadesBar - bar).toFixed(2))]); bar += 7.3; waitOutPause(battle, bar); if (JSON.parse(before)[1].some((left: number, index: number) => Math.abs(state.songs[index].fadesBar - bar - left) > 0.1)) flag('a pause moved the clock or a song') }
    const songsBefore = state.songs.length
    movePlayer(player, battle, direction, step)
    state.sack = Math.min(state.sack, carries)
    const events = updateBattle(battle, player, bar, step)
    const now = battle.twist
    if (events.damageTaken) { out.hurt += events.damageTaken; out.hits++ }
    out.peak = Math.max(out.peak, now.sack)
    if (now.sack > 20 || now.sack < 0) flag('the sack is out of bounds')
    out.searchers = Math.max(out.searchers, now.searchers.length)
    for (const event of events.twist) {
      if (event.kind === 'delivered') out.deliveries.push(event.value)
      if (event.kind === 'gathered') out.gathered++
      if (event.kind === 'scattered') out.scattered += event.value
      if (event.kind === 'stolen') out.stolen++
      if (event.kind === 'fired') out.fired++
      if (event.kind === 'pocketed') out.pocketed += event.value
    }
    if (events.questStepDone) out.stepsAt.push(Math.round(t))
    if (now.lamps !== shownLamps) {
      shownLamps = now.lamps
      for (const each of now.lamps) {
        out.lamps++
        out.far.push(`${Math.round(t)}s:${Math.round(distanceTo(each.position))}u`)
        const here = mapOf(battle)
        if (roomAt(here, each.position) < 1) flag('a lamp stands where there is no room')
        if (each.path.length && each.path.length < 6) flag('note: a cart can roll less than 15 units')
        if (battle.stage === 'fightingBoss' && each.position.z > here.arenaEntrance.z - 1.4) flag('an arena lamp stands beyond the arena')
      }
    }
    for (const each of now.songs) if (kindAt(mapOf(battle), each.position) === 'mountain' || kindAt(mapOf(battle), each.position) === 'deepWater') flag('a song lies on a mountain or in deep water')
    if (songsBefore > 60) flag('too many songs')
    if (t % 1 < step) {
      const entry = describeQuest(battle)
      out.hints.add(entry.hint)
      out.tallies.add(entry.tally)
      if (battle.mood) out.moodKinds.add(battle.mood.kind)
      questTargets(battle, player.position)
    }
    stuckFor += step
    farthest = Math.max(farthest, Math.hypot(player.position.x - stuckFrom.x, player.position.z - stuckFrom.z))
    if (stuckFor > 12) { if (farthest < 3 && Math.hypot(direction.x, direction.z) > 0.5) flag(`the bot stood stuck for 12 s (${names[realmIndex]} ${seed} ${hero} goAt ${goAt} at ${Math.round(player.position.x)},${Math.round(player.position.z)}, room ${roomAt(mapOf(battle), player.position).toFixed(1)})`); stuckFor = 0; farthest = 0; stuckFrom = { ...player.position } }
    if (battle.quest.isComplete && out.done === null) { out.done = t; if (!isAtBoss) break }
    if (isAtBoss && isFight && bossStart === null) bossStart = t
    if (isAtBoss && battle.stage === 'bossDefeated') { out.fell = t - (bossStart ?? 0); break }
    battle.health = battle.fullHealth
    if (battle.outcome === 'defeated') battle.outcome = 'undecided'
    while (hasChestWaiting(battle)) openEnhancement(battle)
    while (battle.levelUpsWaiting) takeUpgrade(battle, drawUpgradeChoices(battle.loadout, battle.unlocked)[0] ?? 'rest')
  }
  const boss = livingBosses(battle)[0]
  out.bossLeft = boss ? Math.round((boss.health / boss.fullHealth) * 100) : 0
  out.final = battle.twist
  return out
}

const seconds = (value: number | null) => (value === null ? 'x' : Math.round(value))
const line = (out: any) => `steps at ${out.stepsAt.join('/')} s, lamps ${out.lamps}, delivered ${out.deliveries.join('+') || '-'}, gathered ${out.gathered}, scattered ${out.scattered}, stolen ${out.stolen}, peak ${out.peak}, hits ${out.hits}`

export const main = async ([part = 'all']: string[]) => {
  const is = (wanted: string) => part === 'all' || part === wanted
  if (is('realms')) for (let realm = 0; realm < 5; realm++) for (const [who, goAt] of [['full sack', 15], ['least load', 4]] as const) {
    const outs = [1, 2, 3, 4, 5].map((n) => run(`SMUGGLE${n}`, realm, { goAt, carries: goAt <= 4 ? goAt : 20, seconds: 600 }))
    console.log(`${names[realm]}, ${who}: ${outs.map(({ done }) => seconds(done)).join(' ')} s${realm === 4 ? `, searchers ${outs[0].searchers}` : ''}`)
    console.log(`   seed 1: ${line(outs[0])}`)
  }
  if (/^[1-5]$/.test(part)) for (const n of [1, 2, 3, 4, 5]) {
    const out = run(`SMUGGLE${n}`, Number(part) - 1)
    console.log(`${names[Number(part) - 1]} seed ${n}: ${seconds(out.done)} s, ${line(out)}\n   lamps at ${out.far.slice(0, 14).join(' ')}`)
  }
  if (is('bosses')) for (let realm = 0; realm < 5; realm++) {
    const out = run('SMUGGLE1', realm, { isAtBoss: true, seconds: 150, goAt: 6 })
    console.log(`${names[realm]} boss: ${out.fell === null ? `alive at ${out.bossLeft}%` : `fell after ${Math.round(out.fell)} s`}, fired ${out.fired}, pocketed ${out.pocketed}, ${line(out)}; hints ${[...out.hints].join(' | ')}`)
  }
  if (is('edges')) {
    for (const [hero, realm] of [['orin', 3], ['vesper', 2]] as const) console.log(`${names[realm]} ${hero}: ${seconds(run('SMUGGLE2', realm, { hero }).done)} s`)
    console.log(`Zinc Yard banks at 4: ${seconds(run('SMUGGLE1', 0, { goAt: 4 }).done)} s; only when full: ${seconds(run('SMUGGLE1', 0, { goAt: 18 }).done)} s`)
    console.log(`Fern Terraces paused: ${seconds(run('SMUGGLE3', 1, { isPausing: true }).done)} s`)
    const idle = run('SMUGGLE1', 0, { isIdle: true, seconds: 120 })
    console.log(`never goes to a lamp: ${line(idle)}; hints ${[...idle.hints].join(' | ')}; tallies ${[...idle.tallies].join(' | ')}; moods ${[...idle.moodKinds].join(' ')}`)
  }
  const sorted = [...advanceTimes].sort((a, b) => a - b)
  console.log(`twist advance mean ${(sorted.reduce((a, b) => a + b, 0) / sorted.length).toFixed(3)} ms, 99% ${sorted[Math.floor(sorted.length * 0.99)].toFixed(3)}, worst ${sorted[sorted.length - 1].toFixed(1)}`)
  console.log('faults', JSON.stringify(faults))
}
