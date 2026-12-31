import { createBattle, hasChestWaiting, openEnhancement, takeUpgrade, updateBattle, waitOutPause } from 'SRC/world/battle'
import { createPlayer, movePlayer } from 'SRC/world/player'
import { drawUpgradeChoices } from 'SRC/world/arsenal'
import { kindAt, mapOf, roomAt } from 'SRC/world/mapOf'
import { describeQuest } from 'SRC/world/quests/questStory'
import { questTargets } from 'SRC/world/quests/questTargets'
import { createFlowField, headingToGoal } from 'SRC/world/flowField'
import { livingBosses } from 'SRC/world/creatures'
import { nextRealm, travel } from 'SRC/world/journey'
import { spotlight } from 'SRC/world/twists/spotlight/spotlight'
import { isDark, nearestLight } from 'SRC/world/twists/spotlight/lights'

const step = 1 / 30
const tempos = [112, 124, 142, 156, 166]
const lazy: Style[] = ['post', 'idle', 'outside', 'camper']
const names = ['Lamplit Parade', 'Velvet Arcade', 'Barrel Yards', 'Rooftop Club', 'Blue Cellar']

const seedRandom = (state: number) => { Math.random = () => { state = (state + 0x6d2b79f5) | 0; let m = Math.imul(state ^ (state >>> 15), 1 | state); m = (m + Math.imul(m ^ (m >>> 7), 61 | m)) ^ m; return ((m ^ (m >>> 14)) >>> 0) / 4294967296 } }
const faults: Record<string, number> = {}
const flag = (what: string) => (faults[what] = (faults[what] ?? 0) + 1)

let advanceTimes: number[] = []
const advance = spotlight.advance
spotlight.advance = (moment) => {
  const at = performance.now()
  advance(moment)
  advanceTimes.push(performance.now() - at)
}

type Style = 'dancer' | 'idle' | 'outside' | 'camper' | 'post' | 'mark'
type Options = { style?: Style; hero?: string; isAtBoss?: boolean; seconds?: number; isPausing?: boolean; bossHealthFalls?: boolean; bossAtBar?: number }

const run = (seed: string, realmIndex: number, { style = 'dancer', hero = 'wanderer', isAtBoss = false, seconds = 420, isPausing = false, bossHealthFalls = false, bossAtBar }: Options = {}) => {
  seedRandom(seed.length * 977 + realmIndex * 31 + Number(seed.slice(-1)))
  const player = createPlayer()
  let bar = Math.random() * 3
  const battle: any = createBattle(bar, player, { levelId: 'midnightQuarter', realmIndex, isAtBoss, seed, hero } as any)
  const barsPerSecond = tempos[realmIndex] / 240
  const out: any = { done: null as number | null, stepsAt: [] as number[], claps: 0, booed: 0, encores: 0, inside: 0, open: 0, hits: 0, kills: 0, fell: null as number | null, hints: new Set<string>(), tallies: new Set<string>(), moods: new Set<string>(), speed: 0, marks: 0, dark: 0, pointed: 0, lightsMost: 0, shares: [0, 0], fight: {} as any }
  let post: any, field: any, fieldFor = '', paused = false, fightStart: number | null = null, stuckFrom = { ...player.position }, stuckFor = 0, farthest = 0, previous: any[] = [], lastPlace: any, camp = { ...player.position }, forced = false

  const walkTo = (goal: { x: number; z: number }, close = 1) => {
    const map = mapOf(battle)
    if (Math.hypot(goal.x - player.position.x, goal.z - player.position.z) < close) return { x: 0, z: 0 }
    const key = `${Math.round(goal.x / 3)},${Math.round(goal.z / 3)}`
    if (key !== fieldFor || field.map !== map) { field = createFlowField(map, goal, 180); fieldFor = key }
    return headingToGoal(field, player.position, goal)
  }

  const spotIn = (light: any) => {
    const map = mapOf(battle)
    for (let back = 0; back < 40; back++) {
      const angle = seconds * 0 + bar * 1.6 + back * 2.4
      const share = back < 20 ? 0.5 : 0.85
      const point = { x: light.position.x + Math.sin(angle) * light.radius * share, z: light.position.z + Math.cos(angle) * light.radius * share }
      if (roomAt(map, point) >= 0.8) return point
    }
    return light.position
  }

  for (let t = 0; t < seconds; t += step) {
    const state = battle.twist
    const map = mapOf(battle)
    const isFight = battle.stage === 'fightingBoss'
    const light: any = nearestLight(state.lights, player.position)
    const distanceTo = (point: any) => Math.hypot(point.x - player.position.x, point.z - player.position.z)
    let direction = { x: 0, z: 0 }
    if (bossAtBar !== undefined && !forced && state.clock.time >= bossAtBar) { forced = true; battle.quest.isComplete = true; battle.quest.stepsDone = 3; Object.assign(player.position, { x: map.corridorEntrance.x, z: map.corridorEntrance.z + 4 }) }
    if (battle.quest.isComplete && battle.stage === 'travelling') direction = walkTo(player.position.z > map.corridorEntrance.z - 3 ? { x: map.corridorEntrance.x, z: map.corridorEntrance.z - 8 } : map.arena.position, 3)
    else if (style === 'idle') direction = walkTo({ x: camp.x + Math.sin(t * 0.7) * 5, z: camp.z + Math.cos(t * 0.7) * 5 })
    else if (style === 'camper') { if (light && distanceTo(camp) < 1 && distanceTo(light.position) > 30) camp = { ...spotIn(light) }; direction = walkTo(camp, 2) }
    else if (style === 'mark' && !isFight) direction = walkTo(state.next?.mark ?? state.place.mark, 1)
    else if (style === 'post') { post ??= light && { ...spotIn(light) }; direction = post ? walkTo(post, 0.6) : { x: 0, z: 0 } }
    else if (!light) direction = { x: 0, z: 0 }
    else if (style === 'outside') direction = distanceTo(light.position) < light.radius + 3 ? { x: (player.position.x - light.position.x) / (distanceTo(light.position) || 1), z: (player.position.z - light.position.z) / (distanceTo(light.position) || 1) } : walkTo({ x: light.position.x + light.radius + 6, z: light.position.z }, 3)
    else direction = walkTo(spotIn(light), 1)

    bar += barsPerSecond * step
    if (isPausing && !paused && state.applause > 15 && state.clock.time > 9) { paused = true; const before = [state.clock.time, state.lastClapBar]; bar += 11.7; waitOutPause(battle, bar); updateBattle(battle, player, bar, 0); if (Math.abs(state.clock.time - before[0]) > 0.01) flag('a pause moved the clock'); if (state.lastClapBar !== before[1]) flag('a pause moved the last clap') }
    movePlayer(player, battle, direction, step)
    if (bossHealthFalls && isFight) { const boss = livingBosses(battle)[0]; if (boss) boss.health -= (boss.fullHealth / 60) * step }
    const events = updateBattle(battle, player, bar, step)
    const now = battle.twist
    if (events.damageTaken) out.hits++
    for (const hit of events.hits) if (battle.enemies.length) void hit
    for (const event of events.twist) {
      if (event.kind === 'clap') out.claps += event.value
      if (event.kind === 'booed') out.booed++
      if (event.kind === 'encore') out.encores++
      if (event.kind === 'gutter') out.dark++
    }
    if (events.questStepDone) out.stepsAt.push(Math.round(t))
    out.lightsMost = Math.max(out.lightsMost, now.lights.length)
    const isOpenQuest = !battle.quest.isComplete && battle.stage !== 'bossDefeated'
    if (isFight) { const boss = livingBosses(battle)[0]; if (boss) { out.bossSeen = (out.bossSeen ?? 0) + 1; if (now.lights.some((l: any) => l.counts && Math.hypot(l.position.x - boss.position.x, l.position.z - boss.position.z) <= l.radius)) out.bossLit = (out.bossLit ?? 0) + 1 } }
    if (isOpenQuest) { out.open += step; if (now.isHeroInside) out.inside += step }
    if (isOpenQuest && now.lights.length) {
      const here = mapOf(battle)
      now.lights.forEach((each: any, index: number) => {
        const last = previous[index]
        const isGliding = now.clock.time - now.movedAt < now.moveBars + 0.1
        if (last && !isGliding && previous.length === now.lights.length && battle.stage === lastPlace) out.speed = Math.max(out.speed, Math.hypot(each.position.x - last.x, each.position.z - last.z) / step)
        if (!each.counts || each.isFalse || isGliding) return
        let canStand = false
        for (let ring = 0; ring <= 3 && !canStand; ring++) for (let turn = 0; turn < 12 && !canStand; turn++) canStand = roomAt(here, { x: each.position.x + Math.sin(turn / 12 * 6.283) * (each.radius + 3) * ring / 3.2, z: each.position.z + Math.cos(turn / 12 * 6.283) * (each.radius + 3) * ring / 3.2 }) >= 0.6
        if (!canStand) flag(`a light has nowhere to stand (${names[realmIndex]}, light ${index})`)
      })
      previous = now.lights.map((each: any) => ({ ...each.position }))
      lastPlace = battle.stage
      if (now.next && now.next !== out.lastNext) { out.lastNext = now.next; out.marks++; if (roomAt(here, now.next.mark) < (isFight ? 1 : 1.7)) flag(`a mark has no room (${names[realmIndex]} ${roomAt(here, now.next.mark).toFixed(1)})`); if (isFight && now.next.mark.z > here.arenaEntrance.z - 2) flag('an arena mark beyond the arena') }
    }
    for (const enemy of battle.enemies) if (kindAt(mapOf(battle), enemy.position) === 'mountain' && enemy.age > 1) { break }
    if (t % 0.5 < step) {
      const entry = describeQuest(battle)
      out.hints.add(entry.hint)
      out.tallies.add(entry.tally)
      if (battle.mood) out.moods.add(battle.mood.kind)
      const targets = questTargets(battle, player.position)
      if (targets.some(({ kind }: any) => kind === 'nextMark')) out.pointed++
      if (targets.length > 3) flag('more arrows than the compass has')
      if (!/^$|^\d+ of \d+ applause$|^The way is open$/.test(entry.tally)) flag(`a tally with a part of a clap: ${entry.tally}`)
    }
    stuckFor += step
    farthest = Math.max(farthest, Math.hypot(player.position.x - stuckFrom.x, player.position.z - stuckFrom.z))
    if (stuckFor > 12) { if (farthest < 3 && Math.hypot(direction.x, direction.z) > 0.5 && !(isFight && style === 'idle')) flag(`the bot stood stuck for 12 s (${names[realmIndex]} ${seed} ${style} at ${Math.round(player.position.x)},${Math.round(player.position.z)})`); stuckFor = 0; farthest = 0; stuckFrom = { ...player.position } }
    if (battle.quest.isComplete && out.done === null && !forced) { out.done = t; if (!isAtBoss && bossAtBar === undefined) break }
    if (isFight && fightStart === null) { fightStart = t; out.fight = { clock: state.clock.time, phase: state.clock.phase?.name } }
    if ((isAtBoss || forced) && battle.stage === 'bossDefeated') { out.fell = t - (fightStart ?? 0); break }
    battle.health = battle.fullHealth
    if (battle.outcome === 'defeated') battle.outcome = 'undecided'
    while (hasChestWaiting(battle)) openEnhancement(battle)
    while (battle.levelUpsWaiting) takeUpgrade(battle, drawUpgradeChoices(battle.loadout, battle.unlocked)[0] ?? 'rest')
  }
  const boss = livingBosses(battle)[0]
  out.bossLeft = boss ? Math.round((boss.health / boss.fullHealth) * 100) : 0
  out.kills = battle.kills
  out.battle = battle
  out.player = player
  out.bar = bar
  return out
}

const seconds = (value: number | null) => (value === null ? 'x' : Math.round(value))
const line = (out: any) => `steps at ${out.stepsAt.join('/') || '-'} s, claps ${out.claps}, booed ${out.booed}, encores ${out.encores}, in the light ${Math.round(out.inside / (out.open || 1) * 100)}%, kills ${out.kills}, hits ${out.hits}, lights ${out.lightsMost}, marks ${out.marks}, arrow to the next mark ${out.pointed}, fastest light ${out.speed.toFixed(1)} u/s`

export const main = async ([part = '1', ...rest]: string[]) => {
  if (/^[1-5]$/.test(part)) for (const n of rest.length ? rest.map(Number) : [1, 2, 3, 4, 5]) {
    const out = run(`SPOT${n}`, Number(part) - 1)
    console.log(`${names[Number(part) - 1]} seed ${n}: ${seconds(out.done)} s, ${line(out)}`)
  }
  if (part === 'lazy') {
    const [realm, seed = 1] = rest.map(Number)
    const styles = rest[2] ? (rest[2].split(',') as Style[]) : lazy
    for (const style of styles) {
      const out = run(`SPOT${seed}`, realm - 1, { style, seconds: 420 })
      console.log(`${names[realm - 1]} seed ${seed} ${style}: ${seconds(out.done)} s, ${line(out)}`)
    }
  }
  if (part === 'bosses') {
    const [realm, seed = 1] = rest.map(Number)
    for (const style of ['dancer', 'idle'] as const) {
      const out = run(`SPOT${seed}`, realm - 1, { isAtBoss: true, seconds: 420, style })
      console.log(`${names[realm - 1]} boss seed ${seed} (${style === 'idle' ? 'ignores the light' : 'follows'}): ${out.fell === null ? `alive at ${out.bossLeft}%` : `fell after ${Math.round(out.fell)} s`}, dark ${out.dark}, boss in the light ${Math.round((out.bossLit ?? 0) / (out.bossSeen || 1) * 100)}%, hits ${out.hits}; hints ${[...out.hints].join(' | ')}`)
    }
  }
  if (part === 'edges') {
    const probe = run('SPOT1', 3, { seconds: 1 })
    const state = probe.battle.twist
    const enemy = (position: any, extra = {}) => ({ position, kind: 'footman', isElite: false, isWarden: false, ...extra }) as any
    const centre = state.lights[1].position
    const far = { x: centre.x + 60, z: centre.z + 60 }
    const slain = (inside: boolean, onStage: boolean, at: any) => {
      Object.assign(state, { applause: 0, lastClapBar: -3, outsideSinceBar: -3, isHeroInside: inside, isHeroOnStage: onStage, barClaps: { bar: 0, lights: [], earned: 0, isDoubled: false } })
      const events: any = { twist: [] }
      spotlight.whenSlain!(probe.battle, enemy(at), events)
      return `${state.applause} claps, ${events.twist.length} spark, boo clock ${state.lastClapBar === -3 ? 'kept' : 'reset'}, outside clock ${state.outsideSinceBar === -3 ? 'kept' : 'reset'}`
    }
    console.log(`lit, hero inside: ${slain(true, true, { ...centre })}`)
    console.log(`lit, hero at the rim: ${slain(false, true, { ...centre })}`)
    console.log(`lit, hero away: ${slain(false, false, { ...centre })}`)
    console.log(`far off, hero inside: ${slain(true, true, far)}`)
    console.log(`far off, hero at the rim: ${slain(false, true, far)}`)
    const cat = run('SPOT2', 3, { isAtBoss: true, seconds: 120, bossHealthFalls: true })
    console.log(`Smoke Cat bled: dark ${cat.dark} times, fell ${seconds(cat.fell)} s, hints ${[...cat.hints].join(' | ')}`)
    const paused = run('SPOT3', 1, { isPausing: true, seconds: 120 })
    console.log(`paused: ${line(paused)}`)
    for (const at of [11.3, 17.9]) { const out = run('SPOT2', 0, { bossAtBar: at, seconds: 120 }); console.log(`boss met mid phrase at bar ${at}: fight clock ${out.fight.clock?.toFixed(2)} ${out.fight.phase}, ${out.fell === null ? `alive ${out.bossLeft}%` : 'fell'}, lights ${out.lightsMost}`) }
    const first = run('SPOT4', 0, { seconds: 400, isAtBoss: true, bossHealthFalls: true })
    const { battle, player } = first
    let bar = first.bar
    const moved = nextRealm(battle)
    for (let n = 0; n < 3000 && battle.realmIndex === 0 && moved; n++) { bar += step * 0.5; travel(battle, player, bar - step * 0.5, bar, step, { twist: [], cues: [] } as any); battle.pickups = []; Object.assign(player.position, mapOf(battle).exit) }
    console.log(`next realm: realm ${battle.realmIndex + 1}, twist ${battle.twist?.kind}, stage ${battle.stage}, applause ${battle.twist?.applause}, lights ${battle.twist?.lights.length}, clock ${battle.twist?.clock.start}`)
    const again = run('SPOT4', 0, { seconds: 20 })
    console.log(`restart: applause ${again.battle.twist.applause}, lights ${again.lightsMost}, ${line(again)}`)
    for (const [hero, realm] of [['orin', 2], ['vesper', 0]] as const) console.log(`${names[realm]} ${hero}: ${seconds(run('SPOT2', realm, { hero }).done)} s`)
    const quiet = run('SPOT1', 4, { style: 'idle', seconds: 60 })
    console.log(`tallies ${[...quiet.tallies].join(' | ')}; hints ${[...quiet.hints].join(' | ')}; moods ${[...quiet.moods].join(' ')}`)
  }
  const sorted = [...advanceTimes].sort((a, b) => a - b)
  console.log(`twist advance mean ${(sorted.reduce((a, b) => a + b, 0) / sorted.length).toFixed(3)} ms, 99% ${sorted[Math.floor(sorted.length * 0.99)].toFixed(3)}, worst ${sorted[sorted.length - 1].toFixed(1)}`)
  console.log('faults', JSON.stringify(faults))
}
