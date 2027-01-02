import { clamp } from '../../../world/maths'
import type { BossAttack, Enemy } from '../../../world/state'
import type { Blend } from './blend'
import { root, type Keys, type Moment, type Motion, type Rig } from './rig'

const usualSwing = 0.09
const usualRecovery = 0.5
const holdBars = 0.035
const barsToRehearse = 0.07
const barsToGather = 0.18
const joltDecay = 16
const joltStrength = 0.3
const firstWindUp = 0.3

const easeOut = (share: number) => 1 - (1 - share) ** 3
const easeBoth = (share: number) => share * share * (3 - 2 * share)
const turnBetween = (from: number, to: number) => Math.atan2(Math.sin(to - from), Math.cos(to - from))

const fullTurn = Math.PI * 2

const unwound = (keys: Keys): Keys => {
  const turn = keys[root]?.turn
  if (!turn || Math.abs(turn[1]) <= Math.PI) return keys
  return { ...keys, [root]: { ...keys[root], turn: [turn[0], turn[1] - Math.round(turn[1] / fullTurn) * fullTurn, turn[2]] } }
}

const momentOf = (boss: Enemy, attack: BossAttack, note: number): Moment => ({
  note,
  notes: attack.count,
  side: note % 2 ? -1 : 1,
  isFirst: note === 0,
  isLast: note === attack.count - 1,
  isTurned: Boolean(boss.hasBroken),
  aside: turnBetween(attack.aim, attack.notes[note].aim),
  shapes: attack.notes[note].shapes,
  attack,
})

const attackPlaying = ({ attack }: Enemy, bar: number) => {
  let playing = attack
  for (let earlier = attack?.unfinished; earlier; earlier = earlier.unfinished) {
    const lastNote = earlier.notes.at(-1)
    if (lastNote && bar < lastNote.callBar + 1 + holdBars) playing = earlier
  }
  return playing
}

export type Played = { engaged: number; facing: number | null; hop: number }

const idle: Played = { engaged: 0, facing: null, hop: 0 }

const recovering = ({ attack }: Enemy, playing: BossAttack | undefined, bar: number) => {
  for (let earlier = attack; earlier; earlier = earlier.unfinished) {
    const lastNote = earlier.notes.at(-1)
    if (earlier !== playing && lastNote && bar >= lastNote.callBar + 1 + holdBars) return earlier
  }
  return undefined
}

export const playAttack = (blend: Blend, rig: Rig, boss: Enemy, bar: number, calm: number, room = 1): Played => {
  const playing = attackPlaying(boss, bar)
  const played = playing ? playNotes(blend, rig, boss, playing, bar, calm, room) : idle
  const earlier = recovering(boss, playing, bar)
  const free = (1 - played.engaged) * room
  if (!earlier || free <= 0) return played
  const before = playNotes(blend, rig, boss, earlier, bar, calm, free)
  return { engaged: played.engaged + before.engaged, facing: played.facing ?? before.facing, hop: played.hop }
}

const playNotes = (blend: Blend, rig: Rig, boss: Enemy, attack: BossAttack, bar: number, calm: number, room: number): Played => {
  const motion: Motion | undefined = rig.motions[attack.move]
  if (!motion || !attack.notes.length) return idle
  const { swing = usualSwing, hop = 0, recover = usualRecovery, faces = 'note', keys } = motion
  const called = attack.notes.filter(({ callBar }) => callBar <= bar + 0.001)
  if (!called.length) return idle
  const hitAt = (note: number) => attack.notes[note].callBar + 1
  const keysOf = (note: number) => {
    const { ready, strike } = keys(momentOf(boss, attack, note))
    return calm < 1 ? { ready: unwound(ready), strike: unwound(strike) } : { ready, strike }
  }
  const aimOf = (note: number) => (faces === 'nothing' ? null : faces === 'start' ? attack.aim : attack.notes[note].aim)
  const last = attack.notes.length - 1

  if (bar < hitAt(0) - Math.min(swing, 0.5)) {
    const latest = called.length - 1
    const since = bar - attack.notes[latest].callBar
    const through = clamp((bar - attack.notes[0].callBar) / Math.max(0.2, 1 - swing), 0, 1)
    const weight = (firstWindUp + (1 - firstWindUp) * easeBoth(through)) * easeOut(clamp((bar - attack.notes[0].callBar) / 0.12, 0, 1))
    const gathered = latest ? easeBoth(clamp((bar - (hitAt(0) - swing - barsToGather)) / barsToGather, 0, 1)) : 0
    const rehearsed = latest ? easeOut(clamp(since / barsToRehearse, 0, 1)) : 1
    const jolt = 1 + Math.exp(-since * joltDecay) * joltStrength * (calm < 1 ? 0 : 1)
    blend.lay(keysOf(latest).ready, weight * jolt * rehearsed * (1 - gathered), calm)
    if (latest) {
      blend.lay(keysOf(latest - 1).ready, weight * (1 - rehearsed) * (1 - gathered), calm)
      blend.lay(keysOf(0).ready, weight * gathered, calm)
    }
    return { engaged: weight, facing: aimOf(gathered > 0.5 ? 0 : latest), hop: 0 }
  }

  const next = attack.notes.findIndex((_, note) => hitAt(note) > bar)
  if (next < 0) {
    const spent = clamp((bar - hitAt(last) - holdBars) / recover, 0, 1)
    const left = (1 - easeBoth(spent)) * room
    blend.lay(unwound(keysOf(last).strike), left, calm)
    return { engaged: left, facing: left > 0.05 ? aimOf(last) : null, hop: 0 }
  }
  const before = next ? hitAt(next - 1) + holdBars : -Infinity
  const swingsAt = Math.max(hitAt(next) - swing, before)
  if (bar < swingsAt) {
    const share = clamp((bar - before) / Math.max(0.001, swingsAt - before), 0, 1)
    const drawn = bar < before ? 0 : easeOut(share)
    blend.lay(keysOf(next - 1).strike, 1 - drawn, calm)
    blend.lay(keysOf(next).ready, drawn, calm)
    return { engaged: 1, facing: aimOf(drawn > 0.4 ? next : next - 1), hop: 0 }
  }
  const share = clamp((bar - swingsAt) / Math.max(0.001, hitAt(next) - swingsAt), 0, 1)
  const thrown = hop ? share : share ** 2.2
  blend.lay(keysOf(next).ready, 1 - thrown, calm)
  blend.lay(keysOf(next).strike, thrown, calm)
  return { engaged: 1, facing: aimOf(next), hop: Math.sin(share * Math.PI) * hop }
}

const barsUntilSnap = 1

export const playTurning = (blend: Blend, { turning: { stagger, snap, recover = 0.8 } }: Rig, { turnedAtBar }: Enemy, bar: number, calm: number) => {
  if (turnedAtBar === undefined) return 0
  const since = bar - turnedAtBar
  if (since < 0 || since > barsUntilSnap + recover) return 0
  if (since < barsUntilSnap) {
    const weight = easeOut(clamp(since / 0.2, 0, 1)) * (0.4 + 0.6 * since)
    blend.lay(stagger(since * 4), weight, calm)
    return weight
  }
  const left = 1 - easeBoth((since - barsUntilSnap) / recover)
  blend.lay(snap, left, calm)
  return left
}
