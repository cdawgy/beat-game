import { createHash } from 'node:crypto'
import { Group } from 'three'
import * as things from './things'
import { appearanceOf, attackSteps, canImprove, describeNextLevel, drawUpgradeChoices, firstItems, highestLevelOf, partnerOf, passiveIds, passives, weaponIds, weapons, weaponStats } from 'SRC/world/arsenal'
import { createBattle, hasChestWaiting, openEnhancement, takeUpgrade, updateBattle, bossHealthShare } from 'SRC/world/battle'
import { createPlayer, movePlayer } from 'SRC/world/player'
import { currentRealm } from 'SRC/world/journey'
import { mapOf } from 'SRC/world/mapOf'
import { completeQuest } from 'SRC/world/quests/questLine'
import { describeQuest } from 'SRC/world/quests/questStory'
import { createPlayStyle, observePlayStyle } from 'SRC/world/playStyle'
import { everyRealm } from 'SRC/world/realms'
import { deedOf, deedsDone, earnedIds, itemsUnlockedBy } from 'SRC/profile/deeds'
import { bestiaryEntries } from 'SRC/menus/bestiary/bestiaryEntries'
import { codexEntries } from 'SRC/menus/codex/codexEntries'
import { buildItemModel } from 'SRC/scene/items/itemModels'
import { wear } from 'SRC/scene/hero/equipment'
import { ascend } from 'SRC/scene/hero/ascension'
import { sculpt } from 'SRC/scene/creatures/creature'
import { createHorde } from 'SRC/scene/creatures/horde'
import { createEffects } from 'SRC/scene/effects/createEffects'
import { showTerrain } from 'SRC/scene/terrain/showTerrain'
import { enemySoundsOf } from 'SRC/music/enemyVoices'
import { tracks } from 'SRC/music/trackList'

const plain = (key: string, value: any): any => {
  if (['climb', 'groundCracked', 'groundFell', 'playerFell'].includes(key)) return undefined
  if (value instanceof Set) return [...value]
  if (typeof value === 'function') return undefined
  if (ArrayBuffer.isView(value)) return createHash('sha1').update(Buffer.from((value as any).buffer, (value as any).byteOffset, (value as any).byteLength)).digest('hex')
  return value
}
const short = (h: any) => h.digest('hex').slice(0, 14)
const hash = (value: unknown) => short(createHash('sha1').update(JSON.stringify(value, plain)))
const seedRandom = (seed: number) => { let s = seed >>> 0; Math.random = () => { s = (s + 0x6d2b79f5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296 } }
const sorted = (value: any): any => (Array.isArray(value) ? value.map(sorted) : value && typeof value === 'object' ? Object.fromEntries(Object.keys(value).sort().map((key) => [key, sorted(value[key])])) : value)

const digest = (root: any) => {
  const h = createHash('sha1')
  const bytes = (a: any, count?: number) => a && h.update(Buffer.from(a.buffer, a.byteOffset, count === undefined ? a.byteLength : count * a.BYTES_PER_ELEMENT))
  let meshes = 0
  root.updateMatrixWorld(true)
  root.traverse((o: any) => {
    h.update(o.type + o.visible + o.renderOrder + JSON.stringify(o.matrixWorld.elements) + JSON.stringify(o.userData, (k, v) => (v?.isObject3D ? 'object' : v)))
    if (!o.geometry) return
    meshes++
    h.update(String(o.count))
    for (const [name, a] of Object.entries<any>(o.geometry.attributes)) { h.update(name); bytes(a.array ?? a.data?.array, a.isInstancedBufferAttribute && o.count !== undefined ? o.count * a.itemSize : undefined) }
    bytes(o.geometry.index?.array); bytes(o.instanceMatrix?.array, o.count * 16); bytes(o.instanceColor?.array, o.count * 3)
    for (const m of [o.material].flat()) h.update(m.type + m.transparent + m.side + m.opacity + m.blending + (m.color ? m.color.toArray().join() : '') + (m.emissive ? m.emissive.getHexString() : '') + (m.vertexShader ?? '') + (m.fragmentShader ?? ''))
  })
  return `${short(h)} ${meshes}`
}

const itemIds = [...weaponIds, ...passiveIds] as any[]
const start = (realmIndex: number, seed: string, isAtBoss: boolean, loadout?: any) => ({ realmIndex, isAtBoss, seed, unlocked: loadout ? itemIds : firstItems, levelId: 'dragonRoad', ...(loadout ? { loadout } : {}) }) as any

const walkTowardsLoot = (battle: any, player: any, step: number) => {
  let x = 0, z = 0
  for (const e of battle.enemies) { const dx = player.position.x - e.position.x, dz = player.position.z - e.position.z, d = Math.hypot(dx, dz) || 1; if (d < 7) { x += (dx / d) * (7 - d) * 0.6; z += (dz / d) * (7 - d) * 0.6 } }
  const loot = battle.pickups.map((p: any) => ({ p, d: Math.hypot(p.position.x - player.position.x, p.position.z - player.position.z) })).sort((a: any, b: any) => a.d - b.d)[0]
  if (loot && loot.d < 40) { x += ((loot.p.position.x - player.position.x) / (loot.d || 1)) * 3; z += ((loot.p.position.z - player.position.z) / (loot.d || 1)) * 3 }
  const landmark = !loot && battle.stage === 'travelling' && mapOf(battle).landmarks[battle.quest.stepsDone]
  if (landmark) { const dx = landmark.position.x - player.position.x, dz = landmark.position.z - player.position.z, d = Math.hypot(dx, dz) || 1; x += (dx / d) * 2; z += (dz / d) * 2 }
  const l = Math.hypot(x, z) || 1
  movePlayer(player, battle, { x: x / l, z: z / l }, step)
}

type Options = { random: number; minutes: number; isAtBoss?: boolean; isRushed?: boolean; loadout?: any; evolved?: any[]; isBossUndying?: boolean; watch?: (battle: any, player: any, events: any, bar: number, t: number) => void }
const run = (realmIndex: number, seed: string, { random, minutes, isAtBoss = false, isRushed = false, loadout, evolved, isBossUndying = false, watch }: Options) => {
  seedRandom(random)
  const player = createPlayer(), battle: any = createBattle(0, player, start(realmIndex, seed, isAtBoss, loadout)), style = createPlayStyle()
  if (loadout) Object.assign(battle, { loadout, evolved: evolved ?? [] })
  const step = 1 / 40, story = createHash('sha1'), tally: Record<string, number> = {}
  const count = (name: string, by = 1) => (tally[name] = (tally[name] ?? 0) + by)
  let bar = 0, since = 0
  for (let t = 0; t < minutes * 60 && battle.outcome !== 'victorious'; t += step) {
    walkTowardsLoot(battle, player, step)
    bar += (currentRealm(battle).set.tempo.start / 240) * step
    since += step
    if (isAtBoss && battle.stage === 'travelling') Object.assign(player.position, { x: mapOf(battle).arenaEntrance.x, z: mapOf(battle).arenaEntrance.z - 3 })
    if (isBossUndying) battle.enemies.forEach((enemy: any) => { if (enemy.fullHealth > 900) enemy.health = enemy.fullHealth })
    if (isRushed && since > 8) {
      since = 0
      const map = mapOf(battle)
      if (battle.stage === 'travelling' && !battle.quest.isComplete) completeQuest(battle)
      else if (battle.stage === 'travelling') Object.assign(player.position, { x: map.arenaEntrance.x, z: map.arenaEntrance.z - 3 })
      else if (battle.stage === 'fightingBoss') battle.enemies.forEach((enemy: any) => (enemy.health = 0))
      else Object.assign(player.position, map.exit)
    }
    const ev = updateBattle(battle, player, bar, step)
    observePlayStyle(style, battle, player, ev, step)
    story.update(JSON.stringify([ev, describeQuest(battle), bossHealthShare(battle)], plain))
    watch?.(battle, player, ev, bar, t)
    for (const each of ev.landed) count(`${each.kind}.${each.effect}`)
    if (ev.hasEnteredRealm) count('entered')
    if (ev.eliteArrived) count(`elite.${ev.eliteArrived}`)
    if (ev.hasRisen) count('risen')
    if (ev.hasDodged) count('dodged')
    count('smashed', ev.smashed.length)
    if (battle.outcome === 'defeated') { battle.outcome = 'undecided'; battle.health = battle.fullHealth }
    if (loadout) { battle.levelUpsWaiting = battle.enhancementsWaiting = battle.lightChestsWaiting = 0; continue }
    while (hasChestWaiting(battle)) openEnhancement(battle)
    while (battle.levelUpsWaiting) takeUpgrade(battle, things.drawUpgradeChoices(battle.loadout, battle.unlocked)[0] ?? 'rest')
  }
  return `state ${hash(battle)} story ${short(story)} style ${hash(style)} realm ${battle.realmIndex + 1} kills ${battle.kills} gold ${battle.gold} ${JSON.stringify(tally)}`
}

const topLevel = (id: any) => highestLevelOf(id)
const frameOf = (battle: any, player: any, barPosition: number, seconds: number) => ({ battle, player, barPosition, beatPulse: 0.4, intensity: 0.4, progress: 0.3, style: createPlayStyle(), palette: [], elapsed: barPosition * 2, seconds }) as any

const showFight = (realmIndex: number, options: Options) => {
  const effects = createEffects(), horde = createHorde(), pictures: string[] = []
  let count = 0
  const summary = run(realmIndex, 'K7QF2M', { ...options, watch(battle, player, events, bar) {
    if (count === 0) showTerrain(mapOf(battle))
    const frame = frameOf(battle, player, bar, 1 / 40)
    effects.react(events, frame); effects.update(frame); horde.update(frame)
    if (++count % 100 === 0) pictures.push(digest(effects.group), digest(horde.group))
  } })
  return `${hash(pictures)} ${pictures.length} ${summary}`
}

const anatomyOf = () => { const bones: any = { legs: [new Group(), new Group()] }; for (const name of ['body', 'head', 'hammerHand', 'bowArm', 'aura', 'cloak', 'root', 'waist']) bones[name] = new Group(); return bones }
const wearing = (pieces: any[], anatomy: any) => hash(pieces.map(({ object, parent }) => [digest(object), parent === anatomy.legs[0] ? 'left' : parent === anatomy.legs[1] ? 'right' : Object.keys(anatomy).find((name) => anatomy[name] === parent)]))

const profileOf = (seed: number) => {
  seedRandom(seed)
  const many = (most: number) => Math.floor(Math.random() ** 2 * most)
  const slain: Record<string, number> = {}
  for (const { id, boss } of everyRealm) { for (const role of ['swarmling', 'footman', 'charger', 'shooter', 'crusher']) slain[`${id}.${role}`] = many(400); if (Math.random() < 0.4) slain[boss] = many(4) }
  const runs = many(12)
  return { slain, runs, goldEarned: many(600), itemsSeen: itemIds.slice(0, many(20)), evolutionsDiscovered: weaponIds.slice(0, many(8)), unlocked: Math.random() < 0.3 ? ['moonblade', 'hourglass'] : [], levelRecords: Math.random() < 0.15 ? {} : { dragonRoad: { furthestRealm: many(5), longestRunSeconds: many(1000), wins: many(runs + 1), fastestWinSeconds: null } } } as any
}

export const dump = () => {
  const lines: string[] = []
  const say = (name: string, make: () => unknown) => { let made; try { made = make() } catch (error) { made = `FAILED ${(error as Error).stack?.split('\n').slice(0, 3).join(' | ')}` } lines.push(`${name} ${typeof made === 'string' ? made : hash(made)}`) }
  const grooves = things.allGrooves(everyRealm)
  say('order.weapons', () => weaponIds.join()); say('order.passives', () => passiveIds.join()); say('order.first', () => firstItems.join()); say('order.earned', () => earnedIds.join()); say('order.codex', () => codexEntries.map(({ key }) => key).join())
  const weaponFacts = ['name', 'rune', 'colour', 'pair', 'introduction', 'evolution', 'base', 'upgrades']
  for (const id of weaponIds) {
    say(`weapon.${id}`, () => sorted(weaponFacts.map((fact) => (weapons as any)[id][fact])))
    say(`weapon.${id}.steps`, () => grooves.map((set: any[]) => set.map((groove) => [1, 4, 8].map((level) => [[], [id]].map((evolved) => attackSteps(id, { [id]: level, windrunnerQuiver: level % 4 } as any, evolved as any, groove))))))
    say(`weapon.${id}.stats`, () => [1, 3, 5, 8].map((level) => [0, 3, 5].map((other) => weaponStats(id, { [id]: level, emberHeart: other, giantsBelt: other, windrunnerQuiver: other } as any, level > 4 ? [id] : []))))
    say(`weapon.${id}.voice`, () => { seedRandom(4); const v = things.voiceOf(id); return sorted([Array.from({ length: 16 }, (_, step) => [v.tick(step), v.feature(step), v.depth(step)]), v.signature()]) })
  }
  for (const id of passiveIds) say(`passive.${id}`, () => sorted(['name', 'rune', 'colour', 'introduction', 'maxLevel'].map((fact) => (passives as any)[id][fact])))
  for (const id of itemIds) {
    say(`item.${id}.text`, () => [partnerOf(id), highestLevelOf(id), deedOf(id), appearanceOf(id), describeNextLevel(id, { [id]: 1 } as any), canImprove(id, { [id]: 5 } as any)].map((each: any) => (each?.name ? [each.name, each.rune, each.colour, each.introduction] : each)))
    say(`item.${id}.model`, () => digest(buildItemModel(id, false)))
    if (weaponIds.includes(id)) { say(`item.${id}.divine`, () => digest(buildItemModel(id, true))); say(`item.${id}.ascended`, () => { seedRandom(2); const a = anatomyOf(); return wearing(ascend(id, a), a) }) }
    for (const [level, evolved] of [[1, false], [3, false], [5, false], [8, true]] as const) if (!evolved || weaponIds.includes(id)) say(`item.${id}.worn.${level}`, () => { seedRandom(3); const a = anatomyOf(); return wearing(wear(id, a, { [id]: level } as any, evolved), a) })
  }
  for (const [name, read] of Object.entries(things.relicFunctions)) say(`relic.${name}`, () => { const values: number[] = []; for (const id of passiveIds) for (let level = 0; level <= 5; level++) values.push(read({ [id]: level })); seedRandom(5); for (let n = 0; n < 60; n++) values.push(read(Object.fromEntries(passiveIds.filter(() => Math.random() < 0.4).map((id) => [id, 1 + Math.floor(Math.random() * 5)])))); return values })
  say('relic.extras', () => [0, 1, 2, 3, 4, 5].map((level) => Array.from({ length: 16 }, (_, step) => things.extrasOnStep({ mirrorRune: level } as any, step))))
  say('draws', () => { seedRandom(8); let loadout: any = { runicHammer: 1 }; const all: any[] = []; for (let n = 0; n < 300; n++) { const drawn = drawUpgradeChoices(loadout, n % 2 ? itemIds : firstItems); all.push(drawn); if (drawn[0]) loadout = n % 40 ? { ...loadout, [drawn[0]]: (loadout[drawn[0]] ?? 0) + 1 } : { runicHammer: 1 } } return all })
  for (const [kind, each] of Object.entries<any>(things.traits)) say(`traits.${kind}`, () => ['health', 'touchDamage', 'strikeDamage', 'radius', 'hop', 'shoveability', 'worth', 'comfortableDistance', 'mostAtOnce'].map((fact) => each[fact]).join())
  say('deeds', () => Array.from({ length: 400 }, (_, seed) => { const profile = profileOf(seed); return [deedsDone(profile), itemsUnlockedBy(profile)] }))
  for (const { creature, realm, ...entry } of bestiaryEntries) say(`bestiary.${entry.key}`, () => `${JSON.stringify(sorted(entry))} ${realm.id} ${creature.gait.style} ${hash([creature.gait, creature.scale, creature.wings, creature.isGhostly])} ${hash(Object.values(sculpt(creature).attributes).map((a: any) => a.array))}`)
  everyRealm.forEach((realm, realmIndex) => {
    const { id, set, terrain, ...facts } = realm as any
    say(`realm.${id}.facts`, () => sorted(['name', 'arenaName', 'boss', 'bossName', 'palette', 'quest', 'enemyNames', 'rolesByZone', 'miniBossHealth', 'gemWorth', 'bossGold'].map((fact) => facts[fact])))
    for (const role of ['swarmling', 'footman', 'charger', 'shooter', 'crusher']) say(`realm.${id}.${role}`, () => hash(Object.values(sculpt(things.creatureOf(id, role)).attributes).map((a: any) => a.array)))
    say(`realm.${id}.boss`, () => hash(Object.values(sculpt(things.bossCreature(realm.boss)).attributes).map((a: any) => a.array)))
    say(`realm.${id}.smash`, () => { seedRandom(6); return sorted([1, 2, 3, 4, 5].map(() => things.smashOf(id)())) })
    say(`realm.${id}.breakable`, () => { const { model, shard, shardColours, light } = things.breakableOf(id); const made = model(); return `${hash([shardColours, light, Object.values(shard().attributes).map((a: any) => a.array)])} ${hash(['solid', 'glow'].map((part) => made[part] && Object.values(made[part].attributes).map((a: any) => a.array)))} ${Object.keys(made)}` })
    for (const track of tracks[realm.set.id]) for (const kind of ['charger', 'shooter', 'crusher', 'boss']) for (const part of ['Call', 'Answer']) say(`voice.${track.id}.${kind}${part}`, () => { seedRandom(7); return sorted(Array.from({ length: 16 }, (_, step) => enemySoundsOf(track, `${kind}${part}` as any, step))) })
    say(`realm.${id}.grooves`, () => sorted(grooves[realmIndex]))
    say(`realm.${id}.rhythms`, () => { seedRandom(realmIndex + 20); return grooves[realmIndex].map((groove: any) => { let rhythms = things.writeRhythms(realm, groove); return Array.from({ length: 60 }, () => (rhythms = things.varyRhythms(rhythms, realm, groove))) }) })
    say(`tracks.${id}`, () => sorted(tracks[realm.set.id].map(({ groove, ...track }: any) => track)))
  })
  say('grooves.saved', () => sorted(grooves[5]))
  say('groove.first', () => JSON.stringify(sorted(grooves[0][0])))
  for (const realm of [0, 1, 2, 3, 4]) {
    say(`run.${realm}.long`, () => run(realm, 'K7QF2M', { random: 11 + realm, minutes: 4.5 }))
    say(`run.${realm}.other`, () => run(realm, 'ABCDEF', { random: 77 + realm, minutes: 1.5 }))
    say(`run.${realm}.boss`, () => run(realm, 'QWERTY', { random: 5 + realm, minutes: 1.4, isAtBoss: true, isBossUndying: true }))
    say(`run.${realm}.rushed`, () => run(realm, 'BRTWLK', { random: 40 + realm, minutes: 2.5, isRushed: true }))
    say(`run.${realm}.everyRelic`, () => run(realm, 'QWERTY', { random: 60 + realm, minutes: 1, loadout: Object.fromEntries([...passiveIds.map((id) => [id, 1 + ((realm + passiveIds.indexOf(id)) % 5)]), ['elvenBow', 3], ['runicHammer', 4]]) }))
    say(`fight.${realm}`, () => showFight(realm, { random: 90 + realm, minutes: 0.8, isAtBoss: realm % 2 === 1, isBossUndying: true }))
  }
  weaponIds.forEach((id, index) => {
    say(`fight.${id}`, () => showFight(index % 5, { random: 100 + index, minutes: 0.35, loadout: { [id]: 2, mirrorRune: 2 } }))
    say(`fight.${id}.evolved`, () => showFight((index + 2) % 5, { random: 200 + index, minutes: 0.35, loadout: { [id]: topLevel(id), mirrorRune: 4, everburningCandle: 3 }, evolved: [id] }))
  })
  return lines
}
