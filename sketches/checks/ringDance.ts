import { createBattle, hasChestWaiting, openEnhancement, takeUpgrade, updateBattle, waitOutPause } from 'SRC/world/battle'
import { createPlayer, movePlayer } from 'SRC/world/player'
import { drawUpgradeChoices } from 'SRC/world/arsenal'
import { kindAt, mapOf, roomAt } from 'SRC/world/mapOf'
import { describeQuest } from 'SRC/world/quests/questStory'
import { questTargets } from 'SRC/world/quests/questTargets'
import { createFlowField, headingToGoal } from 'SRC/world/flowField'
import { livingBosses } from 'SRC/world/creatures'
import { ringDance } from 'SRC/world/twists/ringDance/ringDance'

// Parts, each under a minute: `<realm 1-5> <weak|strong> <seeds...>`, `boss <realm> <weak|strong>`, `edges lazy|pause|next|heroes`, `feat <realm 1-5> <seed> [strong]`, `rules`.
const step = 1 / 30
const tempos = [107, 113, 131, 143, 167]
const names = ['High Pastures', 'Cobble Market', 'Feather Avenue', 'Stacked Houses', 'Sunstone Plaza']

const seedRandom = (state: number) => { Math.random = () => { state = (state + 0x6d2b79f5) | 0; let m = Math.imul(state ^ (state >>> 15), 1 | state); m = (m + Math.imul(m ^ (m >>> 7), 61 | m)) ^ m; return ((m ^ (m >>> 14)) >>> 0) / 4294967296 } }
const faults: Record<string, number> = {}
const flag = (what: string) => (faults[what] = (faults[what] ?? 0) + 1)

const advanceTimes: number[] = []
const advance = ringDance.advance
ringDance.advance = (moment) => {
  const at = performance.now()
  advance(moment)
  advanceTimes.push(performance.now() - at)
}

type Way = 'works' | 'circles' | 'stands' | 'zigzag' | 'onStone' | 'hunts'
type Options = { isStrong?: boolean; hero?: string; isAtBoss?: boolean; seconds?: number; way?: Way; isPausing?: boolean; bossFrom?: number; fightAt?: number }

const run = (seed: string, realmIndex: number, { isStrong = false, hero = 'wanderer', isAtBoss = false, seconds = 420, way = 'works', isPausing = false, bossFrom = 0 }: Options = {}) => {
  seedRandom(seed.length * 977 + realmIndex * 31 + Number(seed.slice(-1)))
  const player = createPlayer()
  let bar = Math.random() * 3 + bossFrom
  const battle: any = createBattle(bar, player, { levelId: 'stoneCarnival', realmIndex, isAtBoss, seed, hero } as any, (isStrong ? { damage: 2, health: 2, pickupRange: 1.5, moveSpeed: 1, experience: 1.5, gold: 1 } : undefined) as any)
  if (isStrong) battle.levelUpsWaiting += 20
  const barsPerSecond = tempos[realmIndex] / 240
  const out: any = { done: null as number | null, steps: [] as number[], fell: null as number | null, hints: new Set<string>(), tallies: new Set<string>(), rings: 0, ringKills: [] as number[], woke: 0, stoned: 0, cuts: 0, biggest: 0, hits: 0, stops: 0, silences: 0, lineSum: 0, samples: 0 }
  let hunt: any = null, lastHunt = 0
  let field: any, fieldFor = '', paused = false, bossStart: number | null = null, stuck = 0, last = { x: 0, z: 0 }, sidestep = 0
  const distanceTo = (point: any) => Math.hypot(point.x - player.position.x, point.z - player.position.z)
  const towards = (point: any) => { const away = distanceTo(point) || 1; return { x: (point.x - player.position.x) / away, z: (point.z - player.position.z) / away } }

  const walkTo = (goal: { x: number; z: number }, close = 1.5) => {
    const map = mapOf(battle)
    if (distanceTo(goal) < close) return { x: 0, z: 0 }
    if (distanceTo(goal) < 6) return towards(goal)
    const key = `${Math.round(goal.x / 4)},${Math.round(goal.z / 4)}`
    if (key !== fieldFor || field.map.kinds !== map.kinds) { field = createFlowField(map, goal, 260); fieldFor = key }
    return headingToGoal(field, player.position, goal)
  }
  const orbit = (centre: any, radius: number) => {
    const angle = Math.atan2(player.position.x - centre.x, player.position.z - centre.z)
    const away = distanceTo(centre)
    const ahead = angle + 0.6
    const wanted = { x: centre.x + Math.sin(ahead) * radius, z: centre.z + Math.cos(ahead) * radius }
    return away > radius + 8 ? walkTo(centre, 1) : towards(wanted)
  }

  for (let t = 0; t < seconds; t += step) {
    const state = battle.twist
    const map = mapOf(battle)
    const isFight = battle.stage === 'fightingBoss'
    let direction = { x: 0, z: 0 }
    const stone = state.stones.filter((each: any) => !each.isSinging).sort((a: any, b: any) => distanceTo(a.position) - distanceTo(b.position))[0]
    const statue = state.statues.filter((each: any) => each.canWakeAt <= state.now + 0.3).sort((a: any, b: any) => distanceTo(a.position) - distanceTo(b.position))[0]
    const wanted = isFight ? 7 : stone ? Math.min(18, stone.need + 1) : 8
    const radiusFor = (least: number) => Math.max(least, (state.line.length * 2.2 + 1) / (Math.PI * 2) - 0.3)
    if (way === 'circles') direction = orbit(map.start, 6)
    else if (way === 'zigzag') direction = { x: Math.sin(t * 2), z: Math.cos(t * 0.37) }
    else if (way === 'stands') direction = { x: 0, z: 0 }
    else if (way === 'hunts') {
      const near = battle.enemies.filter((enemy: any) => distanceTo(enemy.position) < 16).length
      if (state.line.length < 9 && statue) { direction = walkTo(statue.position, 0.5); hunt = null }
      else {
        const crowd = battle.enemies.filter((enemy: any) => distanceTo(enemy.position) < 22)
        if (!hunt && (near >= 30 || t - lastHunt > 18) && state.now - state.lastRingAt > 2 && (state.clock.phase?.kind === 'drop' || t - lastHunt > 30)) {
          const middle = crowd.reduce((sum: any, enemy: any) => ({ x: sum.x + enemy.position.x / crowd.length, z: sum.z + enemy.position.z / crowd.length }), { x: 0, z: 0 })
          const away = crowd.length ? distanceTo(middle) || 1 : 1
          const step = Math.min(4.5, away)
          hunt = { x: player.position.x + ((middle.x - player.position.x) / away) * step, z: player.position.z + ((middle.z - player.position.z) / away) * step, until: t + 5 }
        }
        if (hunt && t > hunt.until) { hunt = null; lastHunt = t }
        direction = hunt ? orbit(hunt, radiusFor(3)) : orbit(map.start, 16)
      }
    }
    else if (way === 'onStone') direction = stone ? orbit(stone.position, stone.radius + 1.2) : { x: 0, z: 0 }
    else if (isFight) {
      const boss = livingBosses(battle)[0]
      direction = statue && state.line.length < wanted && (state.line.length < 5 || distanceTo(statue.position) < 9) ? walkTo(statue.position, 0.5) : boss ? orbit(boss.position, radiusFor(6)) : { x: 0, z: 0 }
    } else if (battle.quest.isComplete && battle.stage === 'travelling') direction = walkTo(player.position.z > map.corridorEntrance.z - 3 ? { x: map.corridorEntrance.x, z: map.corridorEntrance.z - 8 } : map.arena.position, 3)
    else if (statue && (state.line.length < (stone?.need ?? 8) || (state.line.length < wanted && distanceTo(statue.position) < 8))) direction = walkTo(statue.position, 0.5)
    else if (stone) direction = orbit(stone.position, radiusFor(stone.radius + 1.1))
    if (way === 'works') {
      stuck = Math.hypot(player.position.x - last.x, player.position.z - last.z) < 0.1 ? stuck + 1 : 0
      if (stuck > 15) { sidestep = t + 0.6; stuck = 0 }
      if (t < sidestep) direction = { x: direction.z, z: -direction.x }
      last = { ...player.position }
    }

    bar += barsPerSecond * step
    if (isPausing && !paused && state.line.length > 6) {
      paused = true
      const before = JSON.stringify([state.clock.bar, state.line, state.statues, state.now])
      bar += 7.3
      waitOutPause(battle, bar)
      if (JSON.stringify([state.clock.bar, state.line, state.statues, state.now]) !== before) flag('a pause changed the twist')
    }
    movePlayer(player, battle, direction, step)
    const events = updateBattle(battle, player, bar, step)
    const now = battle.twist
    if (now !== state) break
    if (events.damageTaken) out.hits++
    for (const event of events.twist) {
      if (event.kind === 'ring') { out.rings++; if (way === 'hunts') { const enemies = battle.enemies.length; out.mostAround = Math.max(out.mostAround ?? 0, enemies) }; out.ringKills.push(now.lastRing.kills); out.biggest = Math.max(out.biggest, event.value!) }
      if (event.kind === 'woke') out.woke++
      if (event.kind === 'stoned') { out.cuts++; out.stoned += event.value! }
      if (event.kind === 'stopped') out.stops++
      if (event.kind === 'silenceCalled') out.silences++
    }
    for (const dancer of now.line) if (roomAt(mapOf(battle), dancer.position) < -0.2) flag('a dancer off the land')
    if (now.line.length > 18) flag('more than 18 dancers')
    out.lineSum += now.line.length
    out.samples++
    if (events.questStepDone) out.steps.push(Math.round(t))
    if (isFight && bossStart === null) bossStart = t
    if (t % 1 < step) {
      const entry = describeQuest(battle)
      out.hints.add(entry.hint)
      out.tallies.add(entry.tally)
      questTargets(battle, player.position)
    }
    if (battle.quest.isComplete && out.done === null && !isAtBoss) { out.done = t; break }
    if (isAtBoss && battle.stage === 'bossDefeated') { out.fell = t - (bossStart ?? 0); break }
    battle.health = battle.fullHealth
    if (battle.outcome === 'defeated') battle.outcome = 'undecided'
    while (hasChestWaiting(battle)) openEnhancement(battle)
    while (battle.levelUpsWaiting) takeUpgrade(battle, drawUpgradeChoices(battle.loadout, battle.unlocked)[0] ?? 'rest')
  }
  const boss = livingBosses(battle)[0]
  out.bossLeft = boss ? Math.round((boss.health / boss.fullHealth) * 100) : 0
  out.battle = battle
  out.player = player
  return out
}

const seconds = (value: number | null) => (value === null ? 'x' : Math.round(value))
const line = (out: any) => `steps at ${out.steps.join('/') || '-'} s, rings ${out.rings} (kills ${out.ringKills.reduce((a: number, b: number) => a + b, 0)}, biggest ${out.biggest}), woke ${out.woke}, cuts ${out.cuts} (${out.stoned} turned), mean line ${(out.lineSum / (out.samples || 1)).toFixed(1)}, hits ${out.hits}`

const checkRules = () => {
  const player = createPlayer()
  const battle: any = createBattle(1, player, { levelId: 'stoneCarnival', realmIndex: 1, isAtBoss: false, seed: 'CARNIVAL1' } as any)
  let bar = 1
  const tick = () => {
    bar += step * 0.47
    updateBattle(battle, player, bar, step)
    battle.health = battle.fullHealth
  }
  tick()
  const state = battle.twist
  const stone = state.stones[0]
  const hero = player.position
  const around = (centre: any, radius: number, angle: number) => ({ x: centre.x + Math.sin(angle) * radius, z: centre.z + Math.cos(angle) * radius })
  const stand = (centre: any, radius: number, count: number) => {
    const gap = (Math.PI * 2) / (count + 1)
    Object.assign(hero, around(centre, radius, 0))
    state.line = Array.from({ length: count }, (_, index) => ({ position: around(centre, radius, -(index + 1) * gap), facing: 0, look: 0, wokeAt: -9, footprints: [] }))
    Object.assign(state, { lastRingAt: -10, closing: null, statues: [], stareAt: null })
    battle.enemies = []
    battle.strikes = []
    battle.loadout = {}
  }
  const expect = (what: string, isTrue: boolean) => console.log(`${isTrue ? 'ok  ' : 'FAIL'} ${what}`)

  stand(stone.position, 2.3, 5)
  tick()
  expect(`a loop with 5 dancers round a stone for ${stone.need} stays open; hint "${describeQuest(battle).hint}", tally "${describeQuest(battle).tally}"`, state.closing === null && state.struck === null && describeQuest(battle).hint.endsWith(': 2 more dancers for this stone'))
  stand(stone.position, 2.6, 7)
  tick()
  expect('a loop with 7 dancers closes', state.closing !== null)

  const open = around(stone.position, 30, 1)
  const hit = (from: number) => {
    stand(open, 3.5, 9)
    const creature = (away: number) => ({ kind: 'footman', isElite: false, isWarden: false, home: null, position: around(open, away, 1.3), push: { x: 0, z: 0 }, facing: 0, health: 10, fullHealth: 10, age: 0, secondsFlashing: 0, rootedUntilBar: 1e9, dash: null, burnPerSecond: 0, burnSecondsLeft: 0, isPoisoned: false, axeReadyAtBar: 1e9, slowedShare: 0, slowedSecondsLeft: 0 })
    tick()
    const inside = creature(from)
    battle.enemies = [inside]
    for (let frame = 0; frame < 40 && state.closing; frame++) { inside.position = around(open, from, 1.3); tick() }
    return inside.health <= 0
  }
  expect('a ring hits a creature 5 outside its loop', hit(9))
  expect('a ring leaves a creature 8 outside its loop', !hit(12))

  const blow = (isThereAtCall: boolean, isThereAtLanding: boolean) => {
    stand(open, 3, 6)
    state.lastRingAt = state.now + 100
    const dancer = state.line[3]
    const mark = { ...dancer.position }
    const away = around(open, 7.5, Math.atan2(mark.x - open.x, mark.z - open.z))
    if (!isThereAtCall) Object.assign(dancer.position, away)
    const at = battle.previousBar + 0.3
    battle.strikes = [{ kind: null, shape: 'circle', effect: 'slam', source: null, centre: mark, heading: { x: 0, z: 1 }, length: 1, width: 1, damage: 0, callBar: at - 1, hitBar: at, hasLanded: false }]
    state.marked = new WeakMap()
    const before = state.line.length
    const held = { ...(isThereAtCall ? mark : away) }
    for (let frame = 0; frame < 60 && battle.strikes.some((each: any) => !each.hasLanded); frame++) {
      tick()
      const isLate = battle.previousBar > at - 0.1
      Object.assign(dancer.position, isLate ? (isThereAtLanding ? mark : away) : held)
    }
    return before - state.line.length
  }
  expect('a dancer in the mark at the call and at the landing turns, with those behind', blow(true, true) === 3)
  expect('a dancer that walked out keeps its place', blow(true, false) === 0)
  expect('a dancer that walked in after the call is not caught', blow(false, true) === 0)

  stand(open, 3.5, 9)
  state.lastRingAt = state.now + 100
  battle.stage = 'bossDefeated'
  tick()
  expect('when the boss has fallen the line lets go', state.line.length === 0 && state.freed.length === 9)
}

export const main = async ([part = 'all', ...rest]: string[]) => {
  if (/^[1-5]$/.test(part)) {
    const realm = Number(part) - 1
    const [build = 'weak', ...seeds] = rest
    const outs = (seeds.length ? seeds.map(Number) : [1, 2, 3, 4, 5]).map((n) => [n, run(`CARNIVAL${n}`, realm, { isStrong: build === 'strong' })] as const)
    console.log(`${names[realm]} ${build}: ${outs.map(([, out]) => seconds(out.done)).join(' ')} s`)
    for (const [n, out] of outs) console.log(`  seed ${n}: ${line(out)}`)
    console.log(`  hints ${[...outs[0][1].hints].join(' | ')}; tallies ${[...outs[0][1].tallies].slice(0, 6).join(' | ')}`)
  }
  if (part === 'boss') {
    const [realm = '1', build = 'weak'] = rest
    const out = run('CARNIVAL1', Number(realm) - 1, { isAtBoss: true, seconds: 260, bossFrom: Number(realm) * 1.37, isStrong: build === 'strong' })
    console.log(`${names[Number(realm) - 1]} boss ${build}: ${out.fell === null ? `alive at ${out.bossLeft}%` : `fell after ${Math.round(out.fell)} s`}, stops ${out.stops}, silences ${out.silences}, ${line(out)}; hints ${[...out.hints].join(' | ')}`)
  }
  if (part === 'feat') {
    const [realm = '1', seed = '1', build = 'weak'] = rest
    const out = run(`CARNIVAL${seed}`, Number(realm) - 1, { way: 'hunts', seconds: 300, isStrong: build === 'strong' })
    const best = [...out.ringKills].sort((a: number, b: number) => b - a)
    console.log(`${names[Number(realm) - 1]} seed ${seed} hunting: ${out.rings} rings, most kills ${best.slice(0, 6).join(' ')}, rings of 12 or more ${best.filter((kills: number) => kills >= 12).length}, of 10 or more ${best.filter((kills: number) => kills >= 10).length}, most creatures alive at a ring ${out.mostAround}`)
  }
  if (part === 'rules') checkRules()
  const edge = (name: string) => part === 'edges' && (!rest.length || rest.includes(name))
  if (edge('lazy')) for (const way of ['stands', 'circles', 'zigzag', 'onStone'] as const) { const out = run('CARNIVAL1', 1, { way, seconds: 240 }); console.log(`${way}: ${seconds(out.done)} s, ${line(out)}`) }
  if (edge('pause')) { const out = run('CARNIVAL3', 2, { isPausing: true }); console.log(`Feather Avenue paused: ${seconds(out.done)} s`) }
  if (edge('heroes')) for (const [hero, realm] of [['orin', 0], ['vesper', 0], ['vesper', 4]] as const) { const out = run('CARNIVAL2', realm, { hero }); console.log(`${names[realm]} ${hero}: ${seconds(out.done)} s, ${line(out)}`) }
  if (edge('next')) {
    const done = run('CARNIVAL1', 0)
    const { battle, player } = done
    const map = mapOf(battle)
    let bar = battle.previousBar
    for (let t = 0; t < 120 && battle.realmIndex === 0; t += step) {
      bar += (107 / 240) * step
      const boss = livingBosses(battle)[0]
      if (boss) boss.health = 0
      else if (battle.stage === 'bossDefeated') { battle.pickups = []; Object.assign(player.position, map.exit) }
      else Object.assign(player.position, { x: map.arenaEntrance.x, z: map.arenaEntrance.z - 6 })
      updateBattle(battle, player, bar, step)
      battle.health = battle.fullHealth
      while (battle.levelUpsWaiting) takeUpgrade(battle, 'rest')
    }
    const twist = battle.twist
    console.log(`next realm: ${battle.realmIndex}, twist ${twist.kind}, line ${twist.line.length}, statues ${twist.statues.length}, stones ${twist.stones.map((each: any) => `${each.need}/${each.isSinging}`)}, quest ${battle.quest.stepsDone}`)
    const again = run('CARNIVAL1', 0)
    console.log(`restart: ${seconds(again.done)} s after ${seconds(done.done)} s`)
  }
  const sorted = [...advanceTimes].sort((a, b) => a - b)
  if (sorted.length) console.log(`twist advance mean ${(sorted.reduce((a, b) => a + b, 0) / sorted.length).toFixed(3)} ms, 99% ${sorted[Math.floor(sorted.length * 0.99)].toFixed(3)}, worst ${sorted[sorted.length - 1].toFixed(1)}`)
  console.log('faults', JSON.stringify(faults))
}
