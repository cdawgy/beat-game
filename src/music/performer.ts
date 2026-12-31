import { superdough, type Hap, type SoundValue } from '@strudel/web'
import { combatOrbits, orbitOf, roles, type MusicState, type Role } from './layers'
import type { Mixer } from './mixer'
import type { Mix } from './mix'
import type { Moods } from './moods'
import { takesOf } from './sampleLibrary'
import type { Segment } from './segments'
import { swungBar } from './swing'

const approachWhenRoleLeaves: Record<Role, number> = { sub: 0.28, bass: 0.28, drums: 0.42, effects: 0.5, hook: 0.52, pads: 0.7, tops: 0.85 }
export const farthestApproach = 0.02
const softestTouch = 0.9
const loosestTiming = 0.004
const quietestHeartbeat = 0.05
const climbingSteps = [0, 0, 3, 5, 7, 10, 12, 12]

const risen = (sound: SoundValue, rises: string | undefined, approach: number): SoundValue => {
  if (rises === 'speed') return { ...sound, speed: 1 + approach * 0.35, gain: Number(sound.gain ?? 0.8) * (0.75 + approach * 0.35) }
  if (rises === 'pitch') return { ...sound, note: Number(sound.note) + climbingSteps[Math.floor(approach * (climbingSteps.length - 1))] }
  if (rises === 'filter') {
    const opening = 2 ** (approach * 4)
    return { ...sound, ...(sound.bandf ? { bandf: Number(sound.bandf) * opening } : { cutoff: Math.min(16000, Number(sound.cutoff ?? 600) * opening) }) }
  }
  return sound
}

const layerLevels: Record<string, keyof Mix> = { fury: 'furyParts', moving: 'movingParts', flow: 'flowParts' }
const scaled = (value: string | number | undefined, amount: number) => (value === undefined ? undefined : Number(value) * amount)
const withoutGaps = (sound: SoundValue) => Object.fromEntries(Object.entries(sound).filter(([, value]) => value !== undefined))

const shapedBass = (sound: SoundValue, { bassFilter, bassMovement, distortion }: Mix): SoundValue =>
  bassFilter === 1 && bassMovement === 1 && distortion === 1
    ? sound
    : withoutGaps({
        ...sound,
        cutoff: scaled(sound.cutoff, bassFilter), lpdepthfrequency: scaled(sound.lpdepthfrequency, bassFilter), bandf: scaled(sound.bandf, bassFilter),
        lpsync: scaled(sound.lpsync, bassMovement), lprate: scaled(sound.lprate, bassMovement), bpsync: scaled(sound.bpsync, bassMovement), phaserrate: scaled(sound.phaserrate, bassMovement),
        distort: scaled(sound.distort, distortion),
      })

export const createPerformer = (state: MusicState, mixer: Mixer, moods: Moods) => (hap: Hap, time: number, barsPerSecond: number) => {
  const { segment, needs, near = -1, gone = 2, rises, pump, orbit, ...sound } = hap.value as SoundValue & { segment?: Segment }
  const begin = hap.whole?.begin.valueOf() ?? 0
  const lasts = hap.duration.valueOf() / barsPerSecond
  if (!segment) return state.danger > quietestHeartbeat ? superdough({ ...sound, orbit: combatOrbits.heartbeat }, time, lasts, barsPerSecond, begin) : undefined

  const { approach } = state
  const role = roles[Number(orbit) - 1]
  if (!moods.allow(needs as string | undefined, Math.floor(begin))) return
  if (approach < Number(near) || approach >= Number(gone)) return
  if (segment.needsApproach && approach < farthestApproach) return
  if (segment.leavesOnApproach && approach >= approachWhenRoleLeaves[role]) return
  if (segment.hookOnlyFrom !== undefined && begin >= segment.hookOnlyFrom && role !== 'hook') return

  const swungTime = time + (swungBar(begin, segment.groove.swing) - begin) / barsPerSecond
  if (pump) mixer.pumpAt(swungTime, Number(pump), barsPerSecond)
  const isMelodic = sound.note !== undefined
  return superdough(
    {
      ...risen(role === 'bass' ? shapedBass(sound, segment.mix) : sound, rises as string | undefined, approach),
      orbit: orbitOf(segment.deck, Number(orbit)),
      n: isMelodic ? undefined : (sound.n ?? Math.floor(Math.random() * takesOf(String(sound.s)))),
      nudge: isMelodic ? Math.random() * loosestTiming : 0,
      velocity: Number(sound.velocity ?? 1) * (needs ? segment.mix[layerLevels[String(needs)]] ?? 1 : 1) * (softestTouch + Math.random() * (1 - softestTouch)),
    },
    swungTime,
    lasts,
    barsPerSecond,
    begin,
  )
}
