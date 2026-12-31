import { createBattle, hasChestWaiting, openEnhancement, takeUpgrade, updateBattle, waitOutPause } from 'SRC/world/battle'
import { createPlayer, movePlayer } from 'SRC/world/player'
import { drawUpgradeChoices } from 'SRC/world/arsenal'
import { mapOf, roomAt, sealedMapOf } from 'SRC/world/mapOf'
import { describeQuest } from 'SRC/world/quests/questStory'
import { questTargets } from 'SRC/world/quests/questTargets'
import { createFlowField, headingToGoal } from 'SRC/world/flowField'
import { isBoss, livingBosses } from 'SRC/world/creatures'
import { regrowth } from 'SRC/world/twists/regrowth/regrowth'
import { realmRules } from 'SRC/world/twists/regrowth/realmRules'
import { centreOfPatch, colours, patchAt } from 'SRC/world/twists/regrowth/sheet'
import { nearestFirst, shareOfPart, unbloomedParts } from 'SRC/world/twists/regrowth/fields'

// Parts, each under a minute: `<realm 1-5> <seeds...>` (one or two seeds), `boss <realms...>`, `edges heroes|lazy|pause|next`, `stands <realm> <seeds...>`.
// `PARTS=20` in the environment tries another number of leaves to a patch.
if (process.env.PARTS) for (const id of Object.keys(realmRules)) realmRules[id].partsPerPatch = Number(process.env.PARTS)
const step = 1 / 30
const tempos = [110, 118, 126, 136, 143]
const names = ['Ash Flats', 'Baobab Road', 'Termite City', 'River of Reeds', 'Hollow Tree']

const seedRandom = (state: number) => { Math.random = () => { state = (state + 0x6d2b79f5) | 0; let m = Math.imul(state ^ (state >>> 15), 1 | state); m = (m + Math.imul(m ^ (m >>> 7), 61 | m)) ^ m; return ((m ^ (m >>> 14)) >>> 0) / 4294967296 } }
const faults: Record<string, number> = {}
const flag = (what: string) => (faults[what] = (faults[what] ?? 0) + 1)

const advanceTimes: number[] = []
const advance = regrowth.advance
regrowth.advance = (moment) => {
  const at = performance.now()
  advance(moment)
  advanceTimes.push(performance.now() - at)
}

type Way = 'works' | 'circles' | 'stands'
type Options = { hero?: string; isAtBoss?: boolean; seconds?: number; way?: Way; isPausing?: boolean; bossFrom?: number; healBoss?: number }

const run = (seed: string, realmIndex: number, { hero = 'wanderer', isAtBoss = false, seconds = 420, way = 'works', isPausing = false, bossFrom = 0 }: Options = {}) => {
  seedRandom(seed.length * 977 + realmIndex * 31 + Number(seed.slice(-1)))
  const player = createPlayer()
  let bar = Math.random() * 3 + bossFrom
  const battle: any = createBattle(bar, player, { levelId: 'greenReturn', realmIndex, isAtBoss, seed, hero } as any)
  const barsPerSecond = tempos[realmIndex] / 240
  const out: any = { done: null as number | null, blooms: [] as number[], fell: null as number | null, hints: new Set<string>(), tallies: new Set<string>(), moods: new Set<string>(), spawned: 0, spawnedOnGreen: 0, creptBars: new Set<number>(), turned: 0, withered: 0, shares: [] as number[], floodAt: null as number | null, arenaPatches: 0, hits: 0, spawnFar: 0, leaves: 0, dry: 0 }
  let field: any, fieldFor = '', paused = false, bossStart: number | null = null
  let checkAt = 4, escapeUntil = 0, escape = 0
  const checkedFrom = { ...player.position }
  const known = new WeakSet()
  const distanceTo = (point: any) => Math.hypot(point.x - player.position.x, point.z - player.position.z)

  const walkTo = (goal: { x: number; z: number }, close = 2) => {
    const map = mapOf(battle)
    if (distanceTo(goal) < close) return { x: 0, z: 0 }
    const key = `${Math.round(goal.x / 4)},${Math.round(goal.z / 4)}`
    if (key !== fieldFor || field.map !== map) { field = createFlowField(map, goal, 260); fieldFor = key }
    return headingToGoal(field, player.position, goal)
  }

  for (let t = 0; t < seconds; t += step) {
    const state = battle.twist
    const map = mapOf(battle)
    const isFight = battle.stage === 'fightingBoss'
    const around = (centre: any, radius: number, speed = 1) => {
      const wanted = { x: centre.x + Math.sin(t * speed) * radius, z: centre.z + Math.cos(t * speed) * radius }
      return distanceTo(wanted) > 8 ? walkTo(wanted, 1) : { x: (wanted.x - player.position.x) / (distanceTo(wanted) || 1), z: (wanted.z - player.position.z) / (distanceTo(wanted) || 1) }
    }
    let direction = { x: 0, z: 0 }
    const part: any = nearestFirst(unbloomedParts(state.fields), player.position)[0]
    if (isFight) direction = around(livingBosses(battle)[0]?.position ?? map.arena.position, 6, 2)
    else if (battle.quest.isComplete && battle.stage === 'travelling') direction = walkTo(player.position.z > map.corridorEntrance.z - 3 ? { x: map.corridorEntrance.x, z: map.corridorEntrance.z - 8 } : map.arena.position, 3)
    else if (way === 'circles') direction = around(map.start, 20, 0.5)
    else if (way === 'stands') direction = part && distanceTo(part.centre) > 4 ? walkTo(part.centre, 3) : { x: 0, z: 0 }
    // It walks a ring round the field, a narrower one in a strip: what it kills then falls all over the field.
    else if (part) direction = around(part.centre, state.fields[0].isStrip ? 8 : 14, 0.3)

    // A player who runs into a rock walks another way for a moment.
    if (t >= checkAt) {
      if (way === 'works' && !isFight && !battle.quest.isComplete && Math.hypot(player.position.x - checkedFrom.x, player.position.z - checkedFrom.z) < 1) { escapeUntil = t + 1.5; escape += 2.4 }
      checkAt = t + 4
      Object.assign(checkedFrom, player.position)
    }
    if (t < escapeUntil) direction = { x: Math.sin(escape), z: Math.cos(escape) }

    bar += barsPerSecond * step
    if (isPausing && !paused && state.marked.length > 2) {
      paused = true
      const before = JSON.stringify([state.clock.bar, state.marked, [...state.patches].join('')])
      bar += 7.3
      waitOutPause(battle, bar)
      if (JSON.stringify([state.clock.bar, state.marked, [...state.patches].join('')]) !== before) flag('a pause changed the clock or the ground')
    }
    const patchesBefore = Uint8Array.from(state.patches)
    movePlayer(player, battle, direction, step)
    const events = updateBattle(battle, player, bar, step)
    const now = battle.twist
    if (now !== state) break
    if (events.damageTaken) out.hits++
    for (const enemy of battle.enemies) {
      if (known.has(enemy)) continue
      known.add(enemy)
      if (isBoss(enemy) || battle.stage !== 'travelling' || enemy.home || out.done !== null) continue
      out.spawned++
      const patch = patchAt(enemy.position)
      if (patchesBefore[patch] === colours.green || patchesBefore[patch] === colours.bloomed) out.spawnedOnGreen++
      if (distanceTo(enemy.position) > 56) out.spawnFar++
    }
    for (let patch = 0; patch < patchesBefore.length; patch++) {
      if (patchesBefore[patch] === colours.green && now.patches[patch] === colours.ash && !now.isFighting) { out.turned++; out.creptBars.add(now.clock.bar) }
      if (patchesBefore[patch] === colours.bloomed && now.patches[patch] !== colours.bloomed && !now.isFighting) flag('a bloomed patch turned back')
      if (patchesBefore[patch] !== now.patches[patch] && now.patches[patch] !== 0 && !now.countable[patch]) flag('a patch that does not count turned green')
    }
    if (events.questStepDone) out.blooms.push(Math.round(t))
    if (now.thinGround && bar < now.thinGround.openUntilBar) out.wallOpen ||= Math.round(t)
    for (const event of events.twist) if (event.kind === 'leaf') out.leaves++
    else if (event.kind === 'seeded' && event.value === 3) out.dry++
    for (const event of events.twist) if (event.kind === 'floodCalled') out.floodAt = Math.round(t - (bossStart ?? 0))
    if (isFight) {
      if (bossStart === null) { bossStart = t; out.arenaPatches = now.arena.length }
      if (t % 5 < step) out.shares.push(Math.round(now.greenShare * 100))
    }
    if (t % 1 < step) {
      const entry = describeQuest(battle)
      out.hints.add(entry.hint)
      out.tallies.add(entry.tally)
      if (battle.mood) out.moods.add(battle.mood.kind)
      questTargets(battle, player.position)
    }
    if (battle.quest.isComplete && out.done === null) { out.done = t; out.withered = now.fields.filter((each: any) => each.hasWithered).length; if (!isAtBoss) break }
    if (isAtBoss && battle.stage === 'bossDefeated') { out.fell = t - (bossStart ?? 0); break }
    battle.health = battle.fullHealth
    if (battle.outcome === 'defeated') battle.outcome = 'undecided'
    while (hasChestWaiting(battle)) openEnhancement(battle)
    while (battle.levelUpsWaiting) takeUpgrade(battle, drawUpgradeChoices(battle.loadout, battle.unlocked)[0] ?? 'rest')
  }
  const boss = livingBosses(battle)[0]
  out.bossLeft = boss ? Math.round((boss.health / boss.fullHealth) * 100) : 0
  out.fieldsNow = battle.twist.fields.map((each: any) => each.parts.map((part: any) => `${Math.round(shareOfPart(part, battle.twist.patches) * 100)}/${part.patches.length}`).join(' '))
  out.battle = battle
  out.player = player
  return out
}

const seconds = (value: number | null) => (value === null ? 'x' : Math.round(value))
const line = (out: any) => `blooms at ${out.blooms.join('/') || '-'} s, fields ${out.fieldsNow.join(' | ')}, crept ${out.turned}, withered fields ${out.withered}, feats ${out.battle.feats.join(' ') || '-'}, spawned ${out.spawned} (on green ${out.spawnedOnGreen}, far ${out.spawnFar}), hits ${out.hits}, Oda's wall open at ${out.wallOpen ?? '-'}, no ash lost in a field ${out.battle.feats.includes('nothingWithered')}, leaves ${out.leaves}, field kills with no ash near the hero ${out.dry}`

export const main = async ([part = 'all', ...rest]: string[]) => {
  if (/^[1-5]$/.test(part)) {
    const realm = Number(part) - 1
    const outs = (rest.length ? rest.map(Number) : [1, 2, 3, 4, 5]).map((n) => [n, run(`GREEN${n}`, realm)] as const)
    console.log(`${names[realm]}: ${outs.map(([, out]) => seconds(out.done)).join(' ')} s`)
    for (const [n, out] of outs) console.log(`  seed ${n}: ${line(out)}; creep in bars ${[...out.creptBars].sort((a: any, b: any) => a - b).join(',')}`)
    console.log(`  hints ${[...outs[0][1].hints].join(' | ')}; moods ${[...outs[0][1].moods].join(' ')}`)
  }
  if (part === 'stands') {
    const [realm, ...seeds] = rest.map(Number)
    const outs = seeds.map((n) => run(`GREEN${n}`, realm - 1, { way: 'stands' }))
    console.log(`${names[realm - 1]} standing still: ${outs.map((out) => seconds(out.done)).join(' ')} s (x: not done in 420 s), blooms ${outs.map((out) => out.blooms.length).join(' ')}`)
  }
  if (part === 'boss') for (const realm of (rest.length ? [Number(rest[0])] : [1, 2, 3, 4, 5])) for (const n of (rest.length > 1 ? rest.slice(1).map(Number) : [1])) {
    const out = run(`GREEN${n}`, realm - 1, { isAtBoss: true, seconds: 240, bossFrom: realm * 1.37 })
    console.log(`${names[realm - 1]} boss: ${out.fell === null ? `alive at ${out.bossLeft}%` : `fell after ${Math.round(out.fell)} s`}, arena ${out.arenaPatches} patches, green % every 5 s ${out.shares.join(' ')}, flood called at ${out.floodAt ?? '-'} s, hits ${out.hits}; hints ${[...out.hints].join(' | ')}`)
  }
  const edge = (name: string) => part === 'edges' && (!rest.length || rest.includes(name))
  if (edge('heroes')) for (const [hero, realm] of [['orin', 2], ['vesper', 3]] as const) console.log(`${names[realm]} ${hero}: ${seconds(run('GREEN2', realm, { hero }).done)} s`)
  if (edge('lazy')) for (const way of ['stands', 'circles'] as const) { const out = run('GREEN1', 0, { way, seconds: 300 }); console.log(`${way}: ${seconds(out.done)} s, ${line(out)}; tallies ${[...out.tallies].slice(0, 4).join(' | ')}`) }
  if (edge('pause')) {
    const paused = run('GREEN3', 2, { isPausing: true })
    console.log(`Termite City paused: ${seconds(paused.done)} s`)
  }
  if (edge('next')) {
    const done = run('GREEN1', 0)
    const { battle, player } = done
    const map = mapOf(battle)
    let bar = battle.previousBar
    for (let t = 0; t < 120 && battle.realmIndex === 0; t += step) {
      bar += (110 / 240) * step
      const boss = livingBosses(battle)[0]
      if (boss) boss.health = 0
      else if (battle.stage === 'bossDefeated') { battle.pickups = []; Object.assign(player.position, map.exit) }
      else Object.assign(player.position, { x: map.arenaEntrance.x, z: map.arenaEntrance.z - 6 })
      updateBattle(battle, player, bar, step)
      battle.health = battle.fullHealth
      while (battle.levelUpsWaiting) takeUpgrade(battle, 'rest')
    }
    console.log(`next realm: ${battle.realmIndex}, twist ${battle.twist.kind}, green ${battle.twist.patches.filter((v: number) => v === 1 || v === 2).length}, wild ${battle.twist.patches.filter((v: number) => v === 3).length}, fields ${battle.twist.fields.map((f: any) => f.parts.length)}`)
    const again = run('GREEN1', 0)
    console.log(`restart: ${seconds(again.done)} s after ${seconds(done.done)} s`)
    for (let realm = 0; realm < 5; realm++) for (let n = 1; n <= 5; n++) {
      const wet = sealedMapOf({ seed: `GREEN${n}`, levelId: 'greenReturn', realmIndex: realm } as any)
      if (wet.landmarks.length !== 3) flag('a realm has not three fields')
    }
  }
  const sorted = [...advanceTimes].sort((a, b) => a - b)
  if (sorted.length) console.log(`twist advance mean ${(sorted.reduce((a, b) => a + b, 0) / sorted.length).toFixed(3)} ms, 99% ${sorted[Math.floor(sorted.length * 0.99)].toFixed(3)}, worst ${sorted[sorted.length - 1].toFixed(1)}`)
  console.log('faults', JSON.stringify(faults))
}
