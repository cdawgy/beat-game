import { bosses } from '../bosses/bossList'
import type { Boss } from '../bosses/boss'
import { callStrikes } from './callStrikes'
import { createEnemy, isBoss, livingBosses, traits } from './creatures'
import { raisePack } from './enemies'
import { mapOf } from './mapOf'
import type { Point } from './maths'
import { threatMinutes } from './progress'
import { planRide } from './riding'
import type { Battle, BattleEvents, BossAttack, Enemy } from './state'
import { bearing, nearby, type Phrase, type PhraseStart, type Shape } from './strikeShapes'
import { twistOf } from './twists/twistList'

const barsUntilAnswer = 1
const barsToRecover = 0.9
const barsUntilBreak = 1
const barsOfTurning = 2
const beatsPerBar = 4
const stepsPerBeat = 4

const rulesOf = (boss: Enemy): Boss => (isBoss(boss) ? bosses[boss.kind] : (undefined as never))

const isHalfBeaten = (calling: Enemy[]) => {
  const { health, mostAtOnce } = traits[calling[0].kind]
  return calling.reduce((sum, boss) => sum + boss.health, 0) <= (health * mostAtOnce) / 2
}

const startTurning = (calling: Enemy[], bar: number, events: BattleEvents) => {
  for (const boss of calling) Object.assign(boss, { isBelowHalf: true, turnedAtBar: bar, rootedUntilBar: bar + barsUntilBreak + 0.5 })
  for (let beat = 0; beat < beatsPerBar; beat++) events.cues.push({ voice: 'bossCall', bar: bar + beat / beatsPerBar, step: beat * stepsPerBeat })
  events.cues.push({ voice: 'bossAnswer', bar: bar + barsUntilBreak, step: 0 })
}

const isTurning = ({ turnedAtBar }: Enemy, callBar: number) => turnedAtBar !== undefined && callBar < turnedAtBar + barsOfTurning - 0.001

const groundOf = (battle: Battle) => ({ arena: mapOf(battle).arena, gateZ: mapOf(battle).arenaEntrance.z })

const startOf = (battle: Battle, calling: Enemy[], boss: Enemy, player: Point, bar: number): Omit<PhraseStart, 'before' | 'callBar'> => {
  const shared = calling.find(({ attack }) => attack?.startBar === bar)?.attack
  const { aim, target, roll } = shared ?? { aim: bearing(boss.position, player), target: { ...player }, roll: Math.random() }
  return { aim, target, roll, ...groundOf(battle) }
}

const stillLanding = (attack: BossAttack | undefined, callBar: number): BossAttack | undefined => {
  if (!attack) return undefined
  const unfinished = stillLanding(attack.unfinished, callBar)
  const lastNote = attack.notes.at(-1)
  return lastNote && lastNote.callBar + barsUntilAnswer + barsToRecover > callBar ? { ...attack, unfinished } : unfinished
}

const shapesOf = (battle: Battle, calling: Enemy[], boss: Enemy, phrase: Phrase, player: Point, note: number, bar: number, callBar: number): Shape[] => {
  const { length } = battle.rhythms.boss
  const { move } = phrase
  if (!move) return phrase(boss, player, note, length, { aim: 0, target: player, roll: 0, ...groundOf(battle), before: [], callBar })
  const start = startOf(battle, calling, boss, player, bar)
  const isNew = boss.attack?.startBar !== bar
  if (isNew) rulesOf(boss).beforePhrase?.(boss, player, { ...start, callBar })
  const { arena, gateZ, ...kept } = isNew ? { ...start, aim: calling.length > 1 ? start.aim : bearing(boss.position, player) } : start
  const attack = isNew || !boss.attack ? (boss.attack = { move, startBar: bar, ...kept, count: Math.ceil((length - note) / calling.length), notes: [], unfinished: stillLanding(boss.attack, callBar) }) : boss.attack
  const shapes = phrase(boss, player, note, length, { arena, gateZ, ...kept, before: attack.notes.at(-1)?.shapes ?? [], callBar })
  const dash = shapes.find(({ effect }) => effect === 'dash')
  attack.notes.push({ callBar, aim: dash ? Math.atan2(dash.heading.x, dash.heading.z) : bearing(boss.position, player), shapes })
  planRide(boss, shapes, callBar + 1)
  if (boss.ride && rulesOf(boss).soars) boss.isAloft = true
  return shapes
}

export const turnBosses = (calling: Enemy[], bar: number, events: BattleEvents) => {
  const [boss] = calling
  if (rulesOf(boss).turns && boss.turnedAtBar === undefined && isHalfBeaten(calling)) startTurning(calling, bar, events)
}

export const callBoss = (battle: Battle, calling: Enemy[], player: Point, note: number, bar: number, callBar: number) => {
  const boss = calling[note % calling.length]
  const { phrases, belowHalf = [], guards, summons, turns } = rulesOf(boss)
  if (turns) {
    if (isTurning(boss, callBar)) return false
  } else if (note === 0) boss.isBelowHalf = boss.health <= boss.fullHealth / 2
  const round = boss.isBelowHalf ? [...phrases, ...belowHalf] : phrases
  const phrase = round[Math.floor(bar / 2) % round.length]
  const shapes = shapesOf(battle, calling, boss, phrase, player, note, bar, callBar)
  callStrikes(battle, boss, shapes, callBar)
  const summoned = shapes.length ? summons?.find((summon) => summon.phrase === phrase) : undefined
  if (summoned) raisePack(battle, summoned.kind, twistOf(battle)?.summonPoint?.(battle, boss.position) ?? summoned.at(boss.position, player))
  if (guards && note === 0) {
    for (let guard = 0; guard < guards.count; guard++) battle.enemies.push(createEnemy(guards.kind, nearby(boss.position, 4), threatMinutes(battle)))
  }
  return true
}

export const breakBosses = (battle: Battle, bar: number, events: BattleEvents) => {
  for (const boss of livingBosses(battle)) {
    if (boss.turnedAtBar === undefined || boss.hasBroken || bar < boss.turnedAtBar + barsUntilBreak) continue
    boss.hasBroken = true
    events.bossesTurned.push({ kind: boss.kind, position: { ...boss.position } })
  }
}

export const waitOutBosses = (battle: Battle, waited: number) => {
  for (const boss of livingBosses(battle)) {
    if (boss.turnedAtBar !== undefined) boss.turnedAtBar += waited
    boss.ride?.forEach((stop) => (stop.bar += waited))
    for (let attack = boss.attack; attack; attack = attack.unfinished) {
      attack.startBar += waited
      attack.notes.forEach((note) => (note.callBar += waited))
    }
  }
}
