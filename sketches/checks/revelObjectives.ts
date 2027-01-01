import { createBattle, hasChestWaiting, openEnhancement, takeUpgrade, updateBattle } from 'SRC/world/battle'
import { createPlayer, movePlayer } from 'SRC/world/player'
import { drawUpgradeChoices } from 'SRC/world/arsenal'
import { mapOf } from 'SRC/world/mapOf'
import { questTargets } from 'SRC/world/quests/questTargets'
import { createFlowField, headingToGoal } from 'SRC/world/flowField'
import { livingBosses } from 'SRC/world/creatures'

const step = 1 / 40
const tempos = [111, 121, 128, 134, 138]
const names = ['Lantern Market', 'Silver Lawn', 'Hedge Masque', 'Endless Table', "Queen's Court"]
const reaction = 0.25
const mostSecondsInRealm = 600
const still = { x: 0, z: 0 }

const seedRandom = (state: number) => { Math.random = () => { state = (state + 0x6d2b79f5) | 0; let m = Math.imul(state ^ (state >>> 15), 1 | state); m = (m + Math.imul(m ^ (m >>> 7), 61 | m)) ^ m; return ((m ^ (m >>> 14)) >>> 0) / 4294967296 } }
const away = (a: any, b: any) => Math.hypot(a.x - b.x, a.z - b.z)

const aimOfObjective = (battle: any, player: any, mistake: number) => {
  const objective = battle.twist?.objective
  if (!objective) return null
  if (mistake < 0.25) return { point: player.position, near: 1 }
  if (mistake < 0.5 && objective.kind === 'impostor' && objective.isRevealed && !battle.twist.isHushed) return { point: objective.guests[(objective.impostor + 1) % objective.guests.length].position, near: 0.5 }
  if (mistake < 0.5 && objective.kind === 'lastSong' && objective.isKnown) return { point: objective.keys[objective.tune[(objective.answered + 1) % objective.notes]].position, near: 0.5 }
  if (objective.kind === 'crowns') return { point: objective.lantern, near: 5 }
  if (objective.kind === 'danceFloor') {
    const dark = objective.tiles.filter((tile: any) => !tile.isLit).sort((a: any, b: any) => away(a.position, player.position) - away(b.position, player.position))[0]
    return dark ? { point: dark.position, near: 0.5 } : null
  }
  if (objective.kind === 'impostor') return objective.isRevealed && !battle.twist.isHushed ? { point: objective.guests[objective.impostor].position, near: 0.5 } : { point: objective.place, near: 3, calm: true }
  if (objective.kind === 'waiters') return { point: objective.waiter.position, near: 5 }
  if (objective.kind === 'lastSong') return objective.isKnown ? { point: objective.keys[objective.tune[objective.answered]].position, near: 0.5 } : { point: objective.place, near: 3, calm: true }
  return null
}

const goalOf = (battle: any, player: any, mistake: number): { point: any; near: number; calm?: boolean } | null => {
  const map = mapOf(battle)
  if (battle.stage === 'fightingBoss') {
    const boss = livingBosses(battle)[0]
    return boss ? { point: boss.position, near: 7 } : null
  }
  if (battle.stage === 'bossDefeated') return { point: map.exit, near: 0.5 }
  if (battle.quest.isComplete) return { point: player.position.z > map.corridorEntrance.z + 1 ? map.corridorEntrance : map.arena.position, near: 0.5 }
  const aim = aimOfObjective(battle, player, mistake)
  if (aim) return aim
  const target = questTargets(battle, player.position)[0]
  return target ? { point: target.position, near: 6 } : null
}

const wander = (battle: any, player: any, centre: any, t: number, reach: number) => {
  const gem = battle.pickups.filter((pickup: any) => pickup.kind !== 'enhancement' && away(pickup.position, centre) < reach).sort((a: any, b: any) => away(a.position, player.position) - away(b.position, player.position))[0]
  const wanted = gem?.position ?? { x: centre.x + Math.sin(t * 0.8) * 6, z: centre.z + Math.cos(t * 0.8) * 6 }
  const far = away(wanted, player.position) || 1
  return { x: (wanted.x - player.position.x) / far, z: (wanted.z - player.position.z) / far }
}

const playLevel = (seed: string, { onlyRealm = -1, isClumsy = false, hero = 'wanderer' } = {}) => {
  seedRandom([...seed].reduce((sum, letter) => sum * 31 + letter.charCodeAt(0), 7) | 0)
  const player = createPlayer()
  const first = Math.max(0, onlyRealm)
  const battle: any = createBattle(0, player, { levelId: 'endlessRevel', realmIndex: first, isAtBoss: false, seed, hero } as any)
  const rows: any[] = []
  let bar = Math.random() * 3, t = 0, field: any, fieldFor = '', hushedFor = 0
  let row: any = { realm: first, began: 0, quest: null, fight: null, fell: null, steps: [] }
  let mistake = 1, nextMood = 0
  while (t - row.began < mostSecondsInRealm) {
    if (isClumsy && t > nextMood) { mistake = Math.random(); nextMood = t + 2 + Math.random() * 5 }
    const map = mapOf(battle)
    const goal = goalOf(battle, player, mistake)
    let direction: any = still
    if (goal && away(goal.point, player.position) > goal.near) {
      const key = `${Math.round(goal.point.x)},${Math.round(goal.point.z)}`
      if (battle.stage === 'fightingBoss') { const far = away(goal.point, player.position); direction = { x: (goal.point.x - player.position.x) / far, z: (goal.point.z - player.position.z) / far } }
      else {
        if (key !== fieldFor || field.map !== map) { field = createFlowField(map, goal.point, 330); fieldFor = key }
        direction = headingToGoal(field, player.position, goal.point)
      }
    } else direction = wander(battle, player, goal?.point ?? player.position, t, goal?.calm ? 3 : goal ? 8 : 20)
    hushedFor = battle.twist?.isHushed ? hushedFor + step : 0
    if (hushedFor > reaction && mistake > 0.15) direction = still
    bar += (tempos[battle.realmIndex] / 240) * step
    t += step
    movePlayer(player, battle, direction, step)
    const events = updateBattle(battle, player, bar, step)
    battle.health = battle.fullHealth
    if (battle.outcome === 'defeated') battle.outcome = 'undecided'
    while (hasChestWaiting(battle)) openEnhancement(battle)
    while (battle.levelUpsWaiting) takeUpgrade(battle, drawUpgradeChoices(battle.loadout, battle.unlocked)[0] ?? 'rest')
    if (events.questStepDone) row.steps.push(Math.round(t - row.began))
    if (events.questFinished) { row.quest = t - row.began; row.hushes = battle.twist.hushes; row.level = battle.level }
    if (events.bossArrived) row.fight = t - row.began
    if (events.bossFell) row.fell = t - row.began
    if (events.hasEnteredRealm || battle.outcome === 'victorious') {
      rows.push({ ...row, total: t - row.began, strikes: row.strikes })
      if (battle.outcome === 'victorious' || onlyRealm >= 0) return { rows, seconds: t, feats: battle.feats }
      row = { realm: battle.realmIndex, began: t, quest: null, fight: null, fell: null, steps: [] }
    }
  }
  return { rows, seconds: t, stuck: `${names[battle.realmIndex]} ${battle.stage} at ${player.position.x.toFixed(0)},${player.position.z.toFixed(0)}, steps ${battle.quest.stepsDone}` }
}

export const main = async ([count = '5', realm = '-1', manner = '', hero = 'wanderer']: string[]) => {
  const all: any[] = []
  for (let index = 1; index <= Number(count); index++) {
    const out: any = playLevel(`REVEL${index}`, { onlyRealm: Number(realm), isClumsy: manner === 'clumsy', hero })
    all.push(out)
    console.log(`REVEL${index}: ${out.stuck ? `STUCK ${out.stuck}` : `${(out.seconds / 60).toFixed(1)} min`} ${out.rows.map((row: any) => `[${row.realm + 1}: ${row.steps.join('/')} walk ${Math.round(row.fight - row.quest)} boss ${Math.round(row.fell - row.fight)} = ${Math.round(row.total)}, ${row.hushes} hushes, level ${row.level}]`).join(' ')} ${out.feats ?? ''}`)
  }
  const mean = (values: number[]) => Math.round(values.reduce((sum, value) => sum + value, 0) / values.length)
  for (let at = 0; at < 5; at++) {
    const rows = all.flatMap((out) => out.rows.filter((row: any) => row.realm === at))
    if (rows.length) console.log(`${names[at]}: objective ${mean(rows.map((row) => row.quest))} s, boss ${mean(rows.map((row) => row.fell - row.fight))} s, whole realm ${mean(rows.map((row) => row.total))} s`)
  }
  const whole = all.filter((out) => !out.stuck)
  if (whole.length) console.log(`whole: ${(mean(whole.map((out) => out.seconds)) / 60).toFixed(1)} min over ${whole.length} of ${all.length} seeds`)
}
