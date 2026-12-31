import { enemies, enemyRoles } from '../enemies/enemyList'
import { enemiesOf, isCaller } from './creatures'
import type { Groove } from './grooves'
import type { Realm } from './realms/realm'
import type { CallerRole } from './state'

export type RhythmKind = CallerRole | 'boss'
export type Rhythms = Partial<Record<CallerRole, number[]>> & { boss: number[] }
export type Voice = { kind: RhythmKind; role: 'call' | 'answer' }

export const stepsPerBar = 16
export const barsBetweenVariations = 8

const pickFrom = <T>(items: T[]) => items[Math.floor(Math.random() * items.length)]

const partOfBoss = 'hook'
const spareSteps = 2

const kindsIn = (realm: Realm): RhythmKind[] => [...enemyRoles.filter(isCaller).filter((role) => role in realm.rhythm || enemiesOf(realm).includes(role)), 'boss']
const partFollowed = (kind: RhythmKind) => (kind === 'boss' ? partOfBoss : enemies[kind].call.follows)
const beatsOf = (kind: RhythmKind, { rhythm }: Realm) => (kind === 'boss' ? rhythm.boss : (rhythm[kind] ?? enemies[kind].call.rhythm))

const freeSteps = (taken: number[], kind: RhythmKind, realm: Realm, groove: Groove) => {
  const { notes, finestGrid } = beatsOf(kind, realm)
  const playable = groove[partFollowed(kind)].filter((step) => step % finestGrid === 0).slice(0, notes + spareSteps)
  const free = playable.filter((step) => !taken.includes(step))
  if (free.length) return free
  return Array.from({ length: stepsPerBar / finestGrid }, (_, index) => index * finestGrid).filter((step) => !taken.includes(step))
}

const fillRhythm = (kept: number[], kind: RhythmKind, realm: Realm, groove: Groove) => {
  const steps = [...kept]
  while (steps.length < beatsOf(kind, realm).notes) steps.push(pickFrom(freeSteps(steps, kind, realm, groove)))
  return steps.sort((a, b) => a - b)
}

const writeForAll = (realm: Realm, write: (kind: RhythmKind) => number[]) => Object.fromEntries(kindsIn(realm).map((kind) => [kind, write(kind)])) as Rhythms

export const writeRhythms = (realm: Realm, groove: Groove): Rhythms => writeForAll(realm, (kind) => fillRhythm([], kind, realm, groove))

export const varyRhythms = (rhythms: Rhythms, realm: Realm, groove: Groove): Rhythms =>
  writeForAll(realm, (kind) => {
    const steps = rhythms[kind] ?? []
    const dropped = Math.floor(Math.random() * steps.length)
    return fillRhythm(steps.filter((_, index) => index !== dropped), kind, realm, groove)
  })

export const callerInBar = (bar: number, callers: CallerRole[], hasBoss: boolean): RhythmKind | null => {
  const phrase = Math.floor(bar / 2)
  if (hasBoss) return bar % 2 === 0 ? 'boss' : callers.length ? callers[phrase % callers.length] : null
  if (!callers.length) return null
  if (bar % 2 === 0) return callers[phrase % callers.length]
  return callers.length > 1 ? callers[(phrase + 1) % callers.length] : null
}
