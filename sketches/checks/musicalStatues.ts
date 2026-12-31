import { createBattle, hasChestWaiting, openEnhancement, takeUpgrade, updateBattle, waitOutPause } from 'SRC/world/battle'
import { createPlayer, movePlayer } from 'SRC/world/player'
import { drawUpgradeChoices } from 'SRC/world/arsenal'
import { kindAt, mapOf, roomAt, sealedMapOf } from 'SRC/world/mapOf'
import { questTargets } from 'SRC/world/quests/questTargets'
import { describeQuest } from 'SRC/world/quests/questStory'
import { createFlowField, headingToGoal } from 'SRC/world/flowField'
import { livingBosses, traits } from 'SRC/world/creatures'
import { reachableFrom, cellUnder } from 'SRC/world/routes'
import { evictFrom, isInWall } from 'SRC/world/twists/musicalStatues/walls'
import { obstaclesNear } from 'SRC/world/obstacleLookup'
import { isStandingFast } from 'SRC/world/standFast'
import { groundUnderPlayer } from 'SRC/world/hovering'
import { rulesOfBoss } from 'SRC/world/twists/musicalStatues/bossRules'
import { planHedges } from 'SRC/world/twists/musicalStatues/hedgePlans'
import { hiddenCellOf } from 'SRC/world/hiddenCell'
import { stopBeams } from 'SRC/world/twists/musicalStatues/fight'

const step = 1 / 40
const tempos = [111, 121, 128, 134, 138]
const names = ['Lantern Market', 'Silver Lawn', 'Hedge Masque', 'Endless Table', "Queen's Court"]
const reaction = 0.25

const seedRandom = (state: number) => { Math.random = () => { state = (state + 0x6d2b79f5) | 0; let m = Math.imul(state ^ (state >>> 15), 1 | state); m = (m + Math.imul(m ^ (m >>> 7), 61 | m)) ^ m; return ((m ^ (m >>> 14)) >>> 0) / 4294967296 } }
const fail: Record<string, number> = {}
const flag = (what: string) => (fail[what] = (fail[what] ?? 0) + 1)
const still = { x: 0, z: 0 }

const run = (seed: string, realmIndex: number, { hero = 'wanderer', isAtBoss = false, isStubborn = false, isPausing = false, seconds = 420, bossShare = 1, isBossHeld = false, isUnarmed = false, isRooted = false } = {}) => {
  seedRandom(seed.length * 977 + realmIndex * 31 + Number(seed.slice(-1)))
  const player = createPlayer()
  let bar = Math.random() * 3
  const made = performance.now()
  const battle: any = createBattle(bar, player, { levelId: 'endlessRevel', realmIndex, isAtBoss, seed, hero } as any)
  const begin = performance.now() - made
  const barsPerSecond = tempos[realmIndex] / 240
  const out: any = { begin, times: [], swapTimes: [], done: null, toll: 0, hurt: 0, spots: 0, hushes: 0, crowns: 0, movedSurvivors: 0, maxPerHush: 0, hushStarts: [], heals: 0, masks: new Set(), dashMoves: 0, fastHushes: 0, hints: new Set(), tallies: new Set(), elitesInHush: 0, elites: 0, stoppedBeams: 0, cues: [] as any[], spotStrikes: new Set<any>() }
  let field: any, fieldFor = '', hushedFor = 0, wasHushed = false, tollThisHush = 0, walls: any, positions = new Map<any, { x: number; z: number }>(), paused = false, hasBossShare = false
  for (let t = 0; t < seconds; t += step) {
    const state = battle.twist
    const map = mapOf(battle)
    hushedFor = state.isHushed ? hushedFor + step : 0
    const target = questTargets(battle, player.position)[0]?.position
    let goal = battle.stage === 'fightingBoss' ? null : battle.quest.isComplete ? (player.position.z > map.corridorEntrance.z ? map.corridorEntrance : map.arena.position) : target
    let direction = still
    if (goal && Math.hypot(goal.x - player.position.x, goal.z - player.position.z) > 6) {
      const key = `${Math.round(goal.x)},${Math.round(goal.z)},${state.plan},${battle.quest.isComplete}`
      if (key !== fieldFor || field.map !== map) { field = createFlowField(map, goal, 330); fieldFor = key }
      direction = headingToGoal(field, player.position, goal)
    } else if (!goal || battle.stage === 'fightingBoss') {
      const centre = battle.stage === 'fightingBoss' ? map.arena.position : goal ?? player.position
      const angle = t * 0.8
      const wanted = { x: centre.x + Math.sin(angle) * (battle.stage === 'fightingBoss' ? 14 : 8), z: centre.z + Math.cos(angle) * (battle.stage === 'fightingBoss' ? 14 : 8) }
      const away = Math.hypot(wanted.x - player.position.x, wanted.z - player.position.z) || 1
      direction = { x: (wanted.x - player.position.x) / away, z: (wanted.z - player.position.z) / away }
    } else direction = { x: Math.sin(t * 2) * 0.8, z: Math.cos(t * 2) * 0.8 }
    if (state.isHushed && !isStubborn && hushedFor > reaction) direction = still
    bar += barsPerSecond * step
    if (isPausing && !paused && state.isHushed) { paused = true; bar += 7.3; waitOutPause(battle, bar) }
    const bosses = livingBosses(battle)
    if (bosses.length && !hasBossShare) { hasBossShare = true; bosses[0].health *= bossShare }
    if (isBossHeld && bosses[0] && !state.isHushed) bosses[0].health = bosses[0].fullHealth * bossShare
    if (isUnarmed && battle.stage === 'fightingBoss') { battle.loadout = {}; battle.placed = []; battle.flyers = []; battle.arrows = []; battle.shockwaves = [] }
    if (isRooted && state.clock.phase && state.clock.phase.name !== 'dance') direction = still
    const healthBefore = bosses[0]?.health
    const wasHushedBefore = state.isHushed
    const at = performance.now()
    const spotsBefore = battle.strikes.filter((strike: any) => !strike.kind).length
    movePlayer(player, battle, direction, step)
    positions = new Map(battle.enemies.map((enemy: any) => [enemy, { ...enemy.position }]))
    const dashing = new Set(battle.enemies.filter((enemy: any) => enemy.dash))
    const health = battle.health
    const events = updateBattle(battle, player, bar, step)
    const took = performance.now() - at
    out.times.push(took)
    const now = battle.twist
    out.toll += now.toll
    tollThisHush += now.toll
    if (events.damageTaken) out.hurt += events.damageTaken
    const spot = events.landed.find((strike: any) => !strike.kind && Math.hypot(strike.centre.x - player.position.x, strike.centre.z - player.position.z) < strike.width)
    if (spot && events.damageTaken) { out.spots++; (out.spotDamage ??= new Set()).add(+events.damageTaken.toFixed(1)) }
    out.spotsCalled = Math.max(out.spotsCalled ?? 0, spotsBefore)
    out.end = t
    if (events.eliteArrived) { out.elites++; if (battle.twist.isHushed) out.elitesInHush++ }
    if (events.eliteArrived && battle.twist.isHushed) flag('an elite arrived in a hush')
    out.hints.add(describeQuest(battle).hint)
    for (const cue of events.cues) if (cue.voice === 'bell' || (!isAtBoss ? false : cue.voice.startsWith('boss'))) out.cues.push({ ...cue, pushedAt: bar })
    for (const strike of battle.strikes) if (!strike.kind) out.spotStrikes.add(strike)
    out.tallies.add(describeQuest(battle).tally)
    if (now.isHushed && !wasHushed) { out.hushStarts.push({ time: +(now.clock.time).toFixed(2), share: bosses[0] ? +(bosses[0].health / bosses[0].fullHealth).toFixed(2) : null }); tollThisHush = 0 }
    if (!now.isHushed && wasHushed) { out.maxPerHush = Math.max(out.maxPerHush, tollThisHush); const boss = livingBosses(battle)[0]; if (boss && healthBefore && boss.health > healthBefore) out.heals++ }
    wasHushed = now.isHushed
    out.stoppedBeams += battle.strikes.filter((strike: any) => strike.kind === 'thousandMask' && strike.effect === 'beam' && !strike.hasLanded && strike.length < 27.9).length
    if (now.isHushed && wasHushedBefore) {
      for (const [enemy, from] of positions) {
        const moved = Math.hypot(enemy.position.x - from.x, enemy.position.z - from.z)
        if (!battle.enemies.includes(enemy) || enemy.dash || dashing.has(enemy) || moved <= 0.6) continue
        if (moved > 8) flag('note: a stray was brought back in the hush')
        else if (Math.hypot(enemy.push.x, enemy.push.z) < 1 && !battle.enemies.some((other: any) => other !== enemy && Math.hypot(other.position.x - from.x, other.position.z - from.z) < 1.3)) flag(isInTree(mapOf(battle), from) ? 'note: an enemy was pushed out of a tree in the hush' : `an enemy walked in the hush`)
      }
      if (events.landed.some((strike: any) => strike.kind && strike.effect !== 'dash')) flag('an attack landed in the hush')
      if (health - battle.health > 0.01 && !now.toll && !events.landed.length && !events.damageTaken) flag('unexplained damage')
      if (battle.hero === 'orin' && isStandingFast(battle)) out.fastHushes++
    }
    if (now.walls !== walls) {
      walls = now.walls
      out.swapTimes.push(took)
      const here = mapOf(battle)
      if (walls.length && roomAt(here, player.position) < 0.5) flag(`the hero is left in a hedge (room ${roomAt(here, player.position).toFixed(1)})`)
      const home = reachableFrom(here.rooms, here.start, 0.5)
      if (walls.length && battle.enemies.some((enemy: any) => !traits[enemy.kind].flies && (roomAt(here, enemy.position) < 0.45 || !isJoined(home, enemy.position)))) flag('a walker is left in a hedge or a pocket after a swap')
      if (battle.stage === 'fightingBoss') out.masks.add(now.arenaPlan)
      else if (walls.length && !isJoined(reachableFrom(here.rooms, here.start, 0.7), player.position) && isJoined(reachableFrom(sealedMapOf(battle).rooms, here.start, 0.7), player.position)) flag('the hero is cut off from the start')
    }
    if (battle.quest.isComplete && out.done === null) { out.done = t; out.hushes = now.hushes; out.crowns = now.crowns; if (!isAtBoss) break }
    if (isAtBoss && battle.stage === 'bossDefeated') {
      const lists = new Set<any>()
      for (let frame = 0; frame < 40; frame++) {
        bar += barsPerSecond * step
        updateBattle(battle, player, bar, step)
        lists.add(battle.twist.walls)
      }
      if (lists.size > 1) flag('the hedges are rebuilt every frame after the boss dies')
      out.fell = true
      break
    }
    battle.health = battle.fullHealth
    if (battle.outcome === 'defeated') battle.outcome = 'undecided'
    while (hasChestWaiting(battle)) openEnhancement(battle)
    while (battle.levelUpsWaiting) takeUpgrade(battle, drawUpgradeChoices(battle.loadout, battle.unlocked)[0] ?? 'rest')
  }
  out.final = battle.twist
  return out
}

const of = (values: number[], share: number) => [...values].sort((a, b) => a - b)[Math.floor((values.length - 1) * share)]
const report = (label: string, out: any) =>
  console.log(label, `quest ${out.done === null ? 'NOT FINISHED' : `${Math.round(out.done)} s`}, hushes ${out.final.hushes}, crowns ${out.final.crowns}, caught ${out.final.eyeStrikes} (worst hush ${out.maxPerHush}), update mean ${(out.times.reduce((a: number, b: number) => a + b, 0) / out.times.length).toFixed(2)} ms, 99% ${of(out.times, 0.99).toFixed(2)}, max ${of(out.times, 1).toFixed(0)}, begin ${Math.round(out.begin)} ms`)

const besideHedges = (walls: any[]) =>
  walls.flatMap((wall) => {
    const isAlongX = wall.halfX > wall.halfZ
    const long = isAlongX ? wall.halfX : wall.halfZ
    const thin = isAlongX ? wall.halfZ : wall.halfX
    const spots: { x: number; z: number }[] = []
    for (let along = -long - 1.5; along <= long + 1.5; along += 1) {
      for (const off of [-1, 0.2, 0.7, 1.2, 1.7, 2.2]) {
        for (const side of [-1, 1]) spots.push(isAlongX ? { x: wall.x + along, z: wall.z + side * (thin + off) } : { x: wall.x + side * (thin + off), z: wall.z + along })
      }
    }
    return spots
  })

const isInTree = (map: any, point: { x: number; z: number }) => obstaclesNear(map, point).some(({ position, radius }) => Math.hypot(position.x - point.x, position.z - point.z) < radius + 0.5)

const isJoined = (reached: Uint8Array, { x, z }: { x: number; z: number }) => [-1.5, 0, 1.5].some((east) => [-1.5, 0, 1.5].some((south) => reached[cellUnder({ x: x + east, z: z + south })] === 1))

const probeWalls = (battle: any, walls: any[], label: string, tally: any) => {
  const state = battle.twist
  state.walls = []
  const base = { ...groundUnderPlayer(battle) }
  const walkers = mapOf(battle)
  const from = reachableFrom(base.rooms, base.start, 0.7)
  state.walls = walls
  const map = mapOf(battle)
  const ground = groundUnderPlayer(battle)
  const reached = reachableFrom(ground.rooms, ground.start, 0.7)
  const spots = besideHedges(walls).filter((spot) => roomAt(base, spot) >= 0.7 && isJoined(from, spot))
  const probe = { ...battle, enemies: [], pickups: [], breakables: [] }
  for (const spot of spots) {
    const player = createPlayer()
    Object.assign(player.position, spot)
    evictFrom(probe, player.position)
    const start = { ...player.position }
    const isFree = Array.from({ length: 16 }, (_, turn) => (turn / 16) * Math.PI * 2).some((angle) => {
      Object.assign(player.position, start)
      Object.assign(player.velocity, still)
      for (let moved = 0; moved < 30; moved++) movePlayer(player, battle, { x: Math.sin(angle), z: Math.cos(angle) }, 0.05)
      return Math.hypot(player.position.x - start.x, player.position.z - start.z) >= 3 && isJoined(reached, player.position)
    })
    tally.hero++
    if (!isFree) { tally.heroStuck++; tally.first ??= `${label} at ${spot.x.toFixed(2)}, ${spot.z.toFixed(2)}, room ${roomAt(ground, start).toFixed(2)}` }
  }
  probe.enemies = spots.filter((spot) => roomAt(walkers, spot) >= 0.5).map((position) => ({ kind: 'footman', position: { ...position } }))
  probe.pickups = spots.map((position) => ({ kind: 'gem', position: { ...position } }))
  evictFrom(probe, { ...map.start })
  const walkable = reachableFrom(map.rooms, map.start, 0.5)
  tally.walkers += probe.enemies.length
  tally.walkersStuck += probe.enemies.filter(({ position }: any) => roomAt(map, position) < 0.45 || !isJoined(walkable, position)).length
  tally.pickups += probe.pickups.length
  tally.pickupsLost += probe.pickups.filter(({ position }: any) => roomAt(map, position) < 0 || !isJoined(walkable, position)).length
}

const probeCell = () => {
  let near = 0, unreached = 0, unclear = 0
  for (const seed of ['T1', 'REVEL1', 'REVEL2', 'REVEL3', 'REVEL4', 'REVEL5', 'K7QF2M']) {
    const battle: any = createBattle(0, createPlayer(), { levelId: 'endlessRevel', realmIndex: 2, isAtBoss: false, seed } as any)
    const map = sealedMapOf(battle)
    const cell = hiddenCellOf(map)
    const stand = { x: cell.wall.x + cell.facing.x * 2, z: cell.wall.z + cell.facing.z * 2 }
    const isClose = (walls: any[]) => walls.some((wall) => isInWall(wall, cell.wall, 16))
    near += planHedges(map).filter(isClose).length
    for (const walls of planHedges(map, cell)) {
      if (isClose(walls)) unclear++
      for (const ground of [map, cell.opened]) {
        battle.captive = { cell, isWallBroken: ground === cell.opened }
        battle.twist.walls = walls
        const walled = mapOf(battle)
        if (!isJoined(reachableFrom(walled.rooms, walled.start, 0.7), ground === cell.opened ? cell.centre : stand)) unreached++
      }
    }
  }
  console.log(`hidden cell in the Hedge Masque, 7 seeds: plans with a hedge within 16 of its wall ${near} when not told of the cell, ${unclear} when told; wall or cell out of reach ${unreached}`)
  if (unclear || unreached) flag('a hedge stands by the hidden cell')
}

const probeFan = () => {
  const battle: any = createBattle(0, createPlayer(), { levelId: 'endlessRevel', realmIndex: 2, isAtBoss: true, seed: 'REVEL1' } as any)
  const wall = { x: 0, z: 0, halfX: 8, halfZ: 1.5 }, far = { x: 0, z: 10, halfX: 8, halfZ: 1.5 }
  const beam: any = { kind: 'thousandMask', shape: 'line', effect: 'beam', source: null, centre: { x: 0, z: 0 }, heading: { x: 0, z: 1 }, length: 28, width: 2, damage: 1, callBar: 0, hitBar: 1, hasLanded: false }
  battle.strikes = [beam]
  stopBeams(battle, [wall, far])
  console.log(`a beam from over a hedge, another 10 ahead: length ${beam.length}`)
  if (beam.length < 8 || beam.length > 9) flag('the fan is wrong over a hedge')
}

const probeHedges = () => {
  probeCell()
  probeFan()
  for (const hero of ['wanderer', 'vesper']) {
    const tally: any = { hero: 0, heroStuck: 0, walkers: 0, walkersStuck: 0, pickups: 0, pickupsLost: 0 }
    for (const seed of hero === 'vesper' ? ['T1', 'REVEL1'] : ['T1', 'REVEL1', 'REVEL2', 'REVEL3', 'REVEL4']) {
      for (let realm = 0; realm < 5; realm++) {
        seedRandom(realm + 1)
        const battle: any = createBattle(0, createPlayer(), { levelId: 'endlessRevel', realmIndex: realm, isAtBoss: false, seed, hero } as any)
        battle.twist.plans.forEach((walls: any[], plan: number) => probeWalls(battle, walls, `${seed} ${names[realm]} plan ${plan}`, tally))
        if (realm !== 2) continue
        const { arena } = sealedMapOf(battle)
        rulesOfBoss('thousandMask').arenaWalls!.forEach((layout, index) => probeWalls(battle, layout.map((wall) => ({ ...wall, x: arena.position.x + wall.x, z: arena.position.z + wall.z })), `${seed} arena layout ${index}`, tally))
      }
    }
    console.log(`${hero}: hero stuck at ${tally.heroStuck} of ${tally.hero} spots beside hedges; walkers ${tally.walkersStuck} of ${tally.walkers}; pickups out of reach ${tally.pickupsLost} of ${tally.pickups}${tally.first ? `; first: ${tally.first}` : ''}`)
    if (tally.heroStuck) flag('the hero cannot get away from a hedge')
    if (tally.walkersStuck) flag('a walker is left in a hedge or a pocket')
    if (tally.pickupsLost) flag('a pickup is left out of reach')
  }
}

export const main = async ([part = 'realms']: string[]) => {
  const seeds = [1, 2, 3, 4, 5].map((n) => `REVEL${n}`)
  if (part === 'realms') {
    for (let realm = 0; realm < 5; realm++) {
      const times = seeds.map((seed) => {
        const out = run(seed, realm)
        report(`${names[realm]} ${seed}:`, out)
        return out.done
      })
      console.log(`== ${names[realm]}: ${times.map((time) => (time === null ? 'x' : Math.round(time))).join(' ')} s`)
    }
  }
  if (part === 'bosses') {
    for (let realm = 0; realm < 5; realm++) {
      const out = run('REVEL1', realm, { isAtBoss: true, seconds: 120, isBossHeld: true, bossShare: 0.45, isUnarmed: realm === 3, isRooted: realm === 1 })
      report(`${names[realm]} boss held at 45%:`, out)
      console.log(`   ran ${Math.round(out.end)} s; hushes at clock ${out.hushStarts.map(({ time, share }: any) => `${Math.round(time)}@${share}`).join(' ')}; hedge layouts ${[...out.masks].join(' ')}; heals ${out.heals}; spots called ${out.spotsCalled}, spot hits ${out.spots}; beam updates stopped by hedges ${out.stoppedBeams}; spots with a call and an answer cue ${[...out.spotStrikes].filter((strike: any) => out.cues.some((cue: any) => cue.voice === 'bossCall' && Math.abs(cue.bar - strike.callBar) < 0.01 && cue.pushedAt < cue.bar) && out.cues.some((cue: any) => cue.voice === 'bossAnswer' && Math.abs(cue.bar - strike.hitBar) < 0.01)).length} of ${out.spotStrikes.size}; hints ${[...out.hints].join(' | ')}`)
    }
    const armed = run('REVEL1', 3, { isAtBoss: true, seconds: 60, isBossHeld: true, bossShare: 0.45 })
    console.log(`Cook while being hit: ${armed.hushStarts.length} hushes, ${armed.heals} heals`)
    const queen = run('REVEL2', 4, { isAtBoss: true, seconds: 90, isBossHeld: true, bossShare: 0.2 })
    console.log(`Queen below a quarter: ran ${Math.round(queen.end)} s, ${queen.hushStarts.length} hushes`)
    for (const [hero, isRooted] of [['orin', true], ['wanderer', true]] as const) {
      const out = run('REVEL1', 1, { hero, isRooted, isAtBoss: true, seconds: 100, isBossHeld: true, bossShare: 0.9 })
      console.log(`Swan with ${hero} standing from last call: updates standing fast in a hush ${out.fastHushes}, spot damage ${[...(out.spotDamage ?? [])]}`)
    }
    const fox = run('REVEL1', 0, { isAtBoss: true, seconds: 60 })
    console.log(`Barker fought to the end: ${fox.final.hushes} hushes, ran ${Math.round(fox.end)} s`)
    for (let realm = 0; realm < 5; realm++) console.log(`${names[realm]} boss slain in the run: ${Boolean(run('REVEL1', realm, { isAtBoss: true, seconds: 200, bossShare: 0.03 }).fell)}`)
  }
  if (part === 'edges') {
    for (let realm = 0; realm < 5; realm++) {
      const out = run('REVEL1', realm)
      const bells = out.cues.filter((cue: any) => cue.voice === 'bell')
      console.log(`${names[realm]} bells: ${bells.length}, on a bar line ${bells.filter((cue: any) => Math.abs(cue.bar - Math.round(cue.bar)) < 1e-6).length}, asked for ahead ${bells.filter((cue: any) => cue.pushedAt < cue.bar).length}, hushes ${out.final.hushes}`)
    }
    for (let realm = 0; realm < 5; realm++) report(`${names[realm]} never stops:`, run('REVEL1', realm, { isStubborn: true, seconds: 150 }))
    for (const hero of ['orin', 'vesper']) for (const realm of [2, 4]) {
      const out = run('REVEL3', realm, { hero })
      report(`${names[realm]} ${hero}:`, out)
      if (hero === 'orin') console.log(`   updates in a hush with Orin standing fast: ${out.fastHushes}`)
    }
    for (const realm of [0, 2, 3]) report(`${names[realm]} paused in a hush:`, run('REVEL4', realm, { isPausing: true }))
    const out = run('REVEL1', 0)
    console.log('hints', [...out.hints].join(' | '), '; tallies', [...out.tallies].join(' | '))
  }
  if (part === 'hedges') probeHedges()
  console.log('faults', JSON.stringify(fail))
}
