import { createBattle, hasChestWaiting, openEnhancement, takeUpgrade, updateBattle, waitOutPause } from 'SRC/world/battle'
import { createPlayer, movePlayer } from 'SRC/world/player'
import { drawUpgradeChoices } from 'SRC/world/arsenal'
import { kindAt, mapOf, roomAt } from 'SRC/world/mapOf'
import { describeQuest } from 'SRC/world/quests/questStory'
import { questTargets } from 'SRC/world/quests/questTargets'
import { createFlowField, headingToGoal } from 'SRC/world/flowField'
import { livingBosses } from 'SRC/world/creatures'
import { northernGale } from 'SRC/world/twists/northernGale/northernGale'
import { along, across, offset, lane } from 'SRC/world/twists/northernGale/plan'
import { reachableFrom, cellUnder } from 'SRC/world/routes'
import { createNorthernGale } from 'SRC/scene/twists/northernGale/northernGale'
import { Color } from 'three'

// Parts, each under a minute: `scene`, `<realm 1-5> <weak|strong> <seeds...>`, `boss <realm> <weak|strong> [plain]`, `maps`, `edges lazy|pause|next|mid|heroes`.
const step = 1 / 30
const tempos = [113, 127, 139, 149, 160]
const bossTempos = [118, 132, 144, 154, 166]
const names = ['Frozen Causeway', 'Ice Works', 'Wolf Pines', 'Aurora Fields', "Wind's Throne"]

const seedRandom = (state: number) => { Math.random = () => { state = (state + 0x6d2b79f5) | 0; let m = Math.imul(state ^ (state >>> 15), 1 | state); m = (m + Math.imul(m ^ (m >>> 7), 61 | m)) ^ m; return ((m ^ (m >>> 14)) >>> 0) / 4294967296 } }
const faults: Record<string, number> = {}
const flag = (what: string) => (faults[what] = (faults[what] ?? 0) + 1)

const palette = [new Color('#ff7ae0'), new Color('#5ae8ff'), new Color('#5a6a9c')]
const spent = { scene: [] as number[], advance: [] as number[], enemyPush: 0, frames: 0 }
const advance = northernGale.advance
northernGale.advance = (moment) => {
  const at = performance.now()
  advance(moment)
  spent.advance.push(performance.now() - at)
  spent.frames++
}
const enemyPush = northernGale.enemyPush!
northernGale.enemyPush = (battle, enemy) => {
  const at = performance.now()
  const result = enemyPush(battle, enemy)
  spent.enemyPush += performance.now() - at
  return result
}

type Way = 'works' | 'circles' | 'stands' | 'zigzag' | 'wiggle' | 'walks' | 'downwind'
type Options = { isStrong?: boolean; hero?: string; isAtBoss?: boolean; seconds?: number; way?: Way; isPausing?: boolean; bossFrom?: number; isPlain?: boolean; scene?: ReturnType<typeof createNorthernGale> }

const run = (seed: string, realmIndex: number, { isStrong = false, hero = 'wanderer', isAtBoss = false, seconds = 420, way = 'works', isPausing = false, bossFrom = 0, isPlain = false, scene }: Options = {}) => {
  seedRandom(seed.length * 977 + realmIndex * 31 + Number(seed.slice(-1)))
  const player = createPlayer()
  let bar = Math.random() * 3 + bossFrom
  const battle: any = createBattle(bar, player, { levelId: 'northWindRoad', realmIndex, isAtBoss, seed, hero } as any, (isStrong ? { damage: 2, health: 2, pickupRange: 1.5, moveSpeed: 1, experience: 1.5, gold: 1 } : undefined) as any)
  if (isStrong) battle.levelUpsWaiting += 20
  const barsPerSecond = (isAtBoss ? bossTempos : tempos)[realmIndex] / 240
  const out: any = { seen: new Set(), breaths: 0, upwindPack: 0, otherPack: 0, done: null as number | null, steps: [] as number[], fell: null as number | null, hints: new Set<string>(), tallies: new Set<string>(), shut: 0, boosts: 0, broke: 0, cracked: 0, turns: 0, hits: 0, rides: 0, mostDrifters: 0, longDashes: 0, longestRide: 0, upwindMost: 0, leeShare: 0, samples: 0, mostEnemies: 0, gales: 0 }
  let field: any, fieldFor = '', paused = false, bossStart: number | null = null, stuck = 0, last = { x: 0, z: 0 }, sidestep = 0, wasBlowing = false
  const distanceTo = (point: any) => Math.hypot(point.x - player.position.x, point.z - player.position.z)
  const towards = (point: any) => { const away = distanceTo(point) || 1; return { x: (point.x - player.position.x) / away, z: (point.z - player.position.z) / away } }
  const walkTo = (goal: { x: number; z: number }, close = 1.5) => {
    const map = mapOf(battle)
    if (distanceTo(goal) < close) return { x: 0, z: 0 }
    if (distanceTo(goal) < 8) return towards(goal)
    const key = `${Math.round(goal.x / 4)},${Math.round(goal.z / 4)}`
    if (key !== fieldFor || field.map.kinds !== map.kinds) { field = createFlowField(map, goal, 300); fieldFor = key }
    return headingToGoal(field, player.position, goal)
  }
  const orbit = (centre: any, radius: number) => {
    const angle = Math.atan2(player.position.x - centre.x, player.position.z - centre.z)
    const ahead = angle + 0.7
    const wanted = { x: centre.x + Math.sin(ahead) * radius, z: centre.z + Math.cos(ahead) * radius }
    return distanceTo(centre) > radius + 8 ? walkTo(centre, 1) : towards(wanted)
  }
  let isGoingUp = false

  for (let t = 0; t < seconds; t += step) {
    const state = battle.twist
    const map = mapOf(battle)
    const isFight = battle.stage === 'fightingBoss'
    const gate = state.gates[state.gate]
    let direction = { x: 0, z: 0 }
    const toTheWind = gate && state.strength > 0 && Math.abs(Math.atan2(state.heading.x * gate.axis.z - state.heading.z * gate.axis.x, state.heading.x * gate.axis.x + state.heading.z * gate.axis.z)) < 0.8
    if (way === 'circles') direction = orbit(map.start, 6)
    else if (way === 'zigzag') direction = { x: Math.sin(t * 2), z: Math.cos(t * 0.37) }
    else if (way === 'stands') direction = { x: 0, z: 0 }
    else if (way === 'downwind') direction = { x: state.heading.x, z: state.heading.z }
    else if (isFight) {
      const boss = livingBosses(battle)[0]
      if (boss) {
        const isBoosted = state.boostUntil > 0 && state.clock.time < state.boostUntil
        const isWindSoon = !isPlain && (state.strength > 0 || state.clock.phase?.name === 'build')
        const forward = along(boss.position, state.nextHeading, player.position)
        const upwind = offset(boss.position, state.nextHeading, -17, 4)
        if (!isWindSoon || isBoosted) direction = orbit(boss.position, 6)
        else {
          if (forward > -3) isGoingUp = true
          if (forward < -15) isGoingUp = false
          direction = isGoingUp || state.strength <= 0 ? walkTo(upwind) : towards(offset(boss.position, state.heading, 4, 4))
        }
      }
    } else if (battle.quest.isComplete && battle.stage === 'travelling') direction = walkTo(player.position.z > map.corridorEntrance.z - 3 ? { x: map.corridorEntrance.x, z: map.corridorEntrance.z - 8 } : map.arena.position, 3)
    else if (gate) {
      const start = offset(gate.position, gate.axis, -lane.start)
      const forward = along(gate.position, gate.axis, player.position)
      const side = across(gate.position, gate.axis, player.position)
      const need = [20, 30, 40][battle.quest.stepsDone]
      if (way === 'walks') direction = forward < -1 && Math.abs(side) < 6 ? towards(offset(gate.position, gate.axis, 8)) : walkTo(offset(gate.position, gate.axis, -20), 2)
      else if (way === 'wiggle') direction = forward < 0 && Math.abs(side) < 9 && (state.strength > 0 || distanceTo(start) < 4) ? (state.strength > 0 ? { x: gate.axis.z * Math.sign(Math.sin(t * 5)), z: -gate.axis.x * Math.sign(Math.sin(t * 5)) } : { x: 0, z: 0 }) : walkTo(start, 2)
      else if (toTheWind && forward < 0 && Math.abs(side) < 9 && (state.ride + -forward >= need + 2 || -forward > need + 3)) direction = towards(offset(gate.position, gate.axis, Math.min(8, forward + 14)))
      else direction = walkTo(start, 2)
    }
    if (way === 'works') {
      stuck = Math.hypot(player.position.x - last.x, player.position.z - last.z) < 0.08 && (direction.x || direction.z) ? stuck + 1 : 0
      if (stuck > 15) { sidestep = t + 0.6; stuck = 0 }
      if (t < sidestep) direction = { x: direction.z, z: -direction.x }
      last = { ...player.position }
    }

    bar += barsPerSecond * step
    if (isPausing && !paused && state.ride > 10) {
      paused = true
      const before = JSON.stringify([state.clock.time, state.ride, state.heading, state.strength])
      bar += 7.3
      waitOutPause(battle, bar)
      if (JSON.stringify([state.clock.time, state.ride, state.heading, state.strength]) !== before) flag('a pause changed the twist')
    }
    movePlayer(player, battle, direction, step)
    const events = updateBattle(battle, player, bar, step)
    const now = battle.twist
    if (now !== state) break
    if (events.damageTaken) out.hits++
    if (scene) {
      const frame: any = { battle, player, barPosition: bar, beatPulse: 0.5, intensity: 0.5, progress: 0, palette, elapsed: t, seconds: step, style: {} }
      const at = performance.now()
      scene.react(events, frame)
      scene.update(frame)
      spent.scene.push(performance.now() - at)
    }
    for (const strike of battle.strikes) {
      if (strike.shape !== 'line' || !strike.source || out.seen.has(strike)) continue
      out.seen.add(strike)
      if (strike.effect === 'dash' && [24, 36, 22.5, 51].includes(strike.length)) out.longDashes++
      if (strike.source.kind === 'oldNorthWind' && strike.width === 5 && strike.effect === 'beam') {
        const wind = now.strength > 0 ? now.heading : now.nextHeading
        if (Math.abs(strike.heading.x - wind.x) + Math.abs(strike.heading.z - wind.z) > 0.01) flag('the breath does not go down the wind')
        out.breaths++
      }
    }
    const howl = battle.strikes.find((strike: any) => strike.source?.kind === 'wolfMother' && strike.width === 12 && !out.seen.has(strike))
    if (howl) {
      out.seen.add(howl)
      const boss = howl.centre
      for (const enemy of battle.enemies) if (enemy.kind === 'swarmling' && enemy.age <= step + 1e-9) { if ((enemy.position.x - boss.x) * -now.nextHeading.x + (enemy.position.z - boss.z) * -now.nextHeading.z > 2) out.upwindPack++; else out.otherPack++ }
    }
    for (const event of events.twist) {
      if (event.kind === 'gateShut') out.shut++
      if (event.kind === 'boost') out.boosts++
      if (event.kind === 'stoneBroke') out.broke++
      if (event.kind === 'stoneCracks') out.cracked++
      if (event.kind === 'turnCalled') out.turns++
    }
    if (now.strength > 0 && !wasBlowing) out.gales++
    wasBlowing = now.strength > 0
    out.longestRide = Math.max(out.longestRide, now.ride)
    out.upwindMost = Math.max(out.upwindMost, now.upwind)
    out.leeShare += now.inLee ? 1 : 0
    out.samples++
    out.mostEnemies = Math.max(out.mostEnemies, battle.enemies.length)
    out.mostDrifters = Math.max(out.mostDrifters, battle.enemies.filter((enemy: any) => enemy.kind === 'drifter' && !enemy.isElite).length)
    if (t % 1 < step) {
      for (const enemy of battle.enemies) if (!Number.isFinite(enemy.position.x + enemy.position.z)) flag('an enemy is nowhere')
      if (kindAt(mapOf(battle), player.position) === 'mountain' && roomAt(mapOf(battle), player.position) < -0.5) flag('the hero is in a wall')
      const entry = describeQuest(battle)
      out.hints.add(entry.hint)
      out.tallies.add(entry.tally)
      questTargets(battle, player.position)
    }
    if (events.questStepDone) out.steps.push(Math.round(t))
    if (isFight && bossStart === null) bossStart = t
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
const line = (out: any) => `steps ${out.steps.join('/') || '-'} s, gales ${out.gales}, shut ${out.shut}, turns ${out.turns}, longest ride ${Math.round(out.longestRide)}, in lee ${Math.round((100 * out.leeShare) / out.samples)}%, hits ${out.hits}, long dashes ${out.longDashes}, most ${out.mostEnemies} (drifters ${out.mostDrifters})`

const shelter = () => {
  for (let realm = 0; realm < 5; realm++) {
    let worst = 0, far = 0, total = 0, unreachable = 0, gatesApart = Infinity
    for (let seed = 1; seed <= 3; seed++) {
      const player = createPlayer()
      const at = performance.now()
      const battle: any = createBattle(1, player, { levelId: 'northWindRoad', realmIndex: realm, isAtBoss: false, seed: `GALE${seed}` } as any)
      const map = mapOf(battle)
      const took = performance.now() - at
      const stones = map.obstacles.filter(({ radius }) => radius >= 1)
      const seen = reachableFrom(map.rooms, map.start, 1.2)
      for (const { position, axis } of battle.twist.gates) {
        if (!seen[cellUnder(offset(position, axis, -lane.start))]) unreachable++
        for (let forward = -lane.start; forward <= 8; forward++) if (roomAt(map, offset(position, axis, forward)) < 1) flag('a lane is blocked')
        for (const other of battle.twist.gates) if (other.position !== position) gatesApart = Math.min(gatesApart, Math.hypot(position.x - other.position.x, position.z - other.position.z))
      }
      for (let z = -120; z <= 120; z += 6) {
        for (let x = -120; x <= 120; x += 6) {
          if (!seen[cellUnder({ x, z })] || Math.hypot(x, z) > 130) continue
          let near = Math.min(...stones.map(({ position }) => Math.hypot(x - position.x, z - position.z)))
          for (let reach = 2; reach < near; reach += 2) for (let angle = 0; angle < 6.28; angle += 0.4) if (kindAt(map, { x: x + Math.sin(angle) * reach, z: z + Math.cos(angle) * reach }) === 'mountain') near = Math.min(near, reach)
          total++
          worst = Math.max(worst, near)
          if (near > 25) far++
        }
      }
      if (seed === 1) console.log(`  ${names[realm]}: map made in ${Math.round(took)} ms, ${stones.length} large stones`)
    }
    console.log(`${names[realm]}: shelter furthest ${Math.round(worst)}, over 25 units ${((100 * far) / total).toFixed(1)}% of ${total} spots, lane starts unreachable ${unreachable}, gates closest ${Math.round(gatesApart)}`)
  }
}

export const main = async ([part = 'all', ...rest]: string[]) => {
  if (/^[1-5]$/.test(part)) {
    const realm = Number(part) - 1
    const [build = 'weak', ...seeds] = rest
    const outs = (seeds.length ? seeds.map(Number) : [1, 2, 3, 4, 5]).map((n) => [n, run(`GALE${n}`, realm, { isStrong: build === 'strong' })] as const)
    console.log(`${names[realm]} ${build}: ${outs.map(([, out]) => seconds(out.done)).join(' ')} s`)
    for (const [n, out] of outs) console.log(`  seed ${n}: ${line(out)}`)
    console.log(`  hints ${[...new Set(outs.flatMap(([, out]) => [...out.hints]))].join(' | ')}`)
    console.log(`  tallies ${[...outs[0][1].tallies].slice(0, 8).join(' | ')} ... ${[...outs[0][1].tallies].slice(-2).join(' | ')}`)
  }
  if (part === 'boss') {
    const [realm = '1', build = 'weak', style = 'rides', seed = '1'] = rest
    const out = run(`GALE${seed}`, Number(realm) - 1, { isAtBoss: true, seconds: 250, bossFrom: Number(realm) * 1.37, isStrong: build === 'strong', isPlain: style === 'plain' })
    console.log(`${names[Number(realm) - 1]} boss ${build} ${style ?? ''}: ${out.fell === null ? `alive at ${out.bossLeft}%` : `fell after ${Math.round(out.fell)} s`}, gales ${out.gales}, boosts ${out.boosts}, stones cracked ${out.cracked} broke ${out.broke}, stones left ${out.battle.twist.stones}, ${line(out)}; long dashes ${out.longDashes}, breaths ${out.breaths}, howl packs upwind ${out.upwindPack} other ${out.otherPack}; hints ${[...out.hints].join(' | ')}`)
  }
  if (part === 'maps') shelter()
  if (part === 'scene') {
    for (const [realm, isAtBoss] of [[1, false], [4, true]] as const) {
      const scene = createNorthernGale()
      run('GALE1', realm, { scene, isAtBoss, seconds: isAtBoss ? 120 : 200 })
      let triangles = 0
      scene.group.traverse((each: any) => { if (each.geometry) triangles += ((each.geometry.index?.count ?? each.geometry.attributes.position.count) / 3) * (each.instanceMatrix ? each.instanceMatrix.count : 1) })
      const sorted = spent.scene.splice(0).slice(300).sort((a, b) => a - b)
      console.log(`${names[realm]}${isAtBoss ? ' boss' : ''}: scene update mean ${(sorted.reduce((a, b) => a + b, 0) / sorted.length).toFixed(3)} ms, 99% ${sorted[Math.floor(sorted.length * 0.99)].toFixed(3)} (after 10 s of warming up); most triangles if every instance were used ${Math.round(triangles)}`)
    }
  }
  const edge = (name: string) => part === 'edges' && (!rest.length || rest.includes(name))
  if (edge('lazy')) for (const way of ['stands', 'circles', 'zigzag', 'downwind', 'walks', 'wiggle'] as const) { const out = run('GALE1', 1, { way, seconds: 300 }); console.log(`${way}: ${seconds(out.done)} s, ${line(out)}`) }
  if (edge('pause')) { const out = run('GALE3', 2, { isPausing: true }); console.log(`Wolf Pines paused: ${seconds(out.done)} s`) }
  if (edge('heroes')) for (const [hero, realm] of [['orin', 0], ['vesper', 0], ['vesper', 4]] as const) { const out = run('GALE2', realm, { hero }); console.log(`${names[realm]} ${hero}: ${seconds(out.done)} s, ${line(out)}`) }
  if (edge('mid')) {
    for (const from of [3.4, 9.1, 14.9]) { const out = run('GALE1', 2, { isAtBoss: true, seconds: 40, bossFrom: from }); console.log(`boss from bar ${from}: gales ${out.gales}, clock ${out.battle.twist.clock.time.toFixed(1)}, stage ${out.battle.stage}, gates open ${out.battle.twist.gates.filter((gate: any) => gate.isOpen).length}, stones ${out.battle.twist.stones}`) }
  }
  if (edge('next')) {
    const done = run('GALE1', 0)
    const { battle, player } = done
    let map = mapOf(battle)
    let bar = battle.previousBar
    for (let t = 0; t < 120 && battle.realmIndex === 0; t += step) {
      bar += (113 / 240) * step
      const boss = livingBosses(battle)[0]
      if (boss) boss.health = 0
      else if (battle.stage === 'bossDefeated') { battle.pickups = []; Object.assign(player.position, map.exit) }
      else Object.assign(player.position, { x: map.arenaEntrance.x, z: map.arenaEntrance.z - 6 })
      updateBattle(battle, player, bar, step)
      battle.health = battle.fullHealth
      while (battle.levelUpsWaiting) takeUpgrade(battle, 'rest')
      map = mapOf(battle)
    }
    const twist = battle.twist
    console.log(`next realm: ${battle.realmIndex}, twist ${twist.kind}, gate ${twist.gate}, open ${twist.gates.filter((gate: any) => gate.isOpen).length} of ${twist.gates.length}, ride ${twist.ride}, stones ${twist.stones}, fighting ${twist.isFighting}, quest ${battle.quest.stepsDone}`)
    const again = run('GALE1', 0)
    console.log(`restart: ${seconds(again.done)} s after ${seconds(done.done)} s`)
  }
  const sorted = [...spent.advance].sort((a, b) => a - b)
  if (sorted.length) console.log(`twist per frame: advance mean ${(sorted.reduce((a, b) => a + b, 0) / sorted.length).toFixed(3)} ms, 99% ${sorted[Math.floor(sorted.length * 0.99)].toFixed(3)}, worst ${sorted[sorted.length - 1].toFixed(1)}; wind on enemies mean ${(spent.enemyPush / spent.frames).toFixed(3)} ms`)
  console.log('faults', JSON.stringify(faults))
}
