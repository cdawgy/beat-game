import type { Pattern } from '@strudel/web'
import { grooveOf } from '../world/grooves'
import type { Realm } from '../world/realms'
import { barsLeftInClimbPart, barsOfClimb, barsPerClimbPart, climbBarAt, islandOfClimbBar, placeOfClimbBar, type ClimbHeard } from './climbScore'
import { cueLookaheadBars, type DeckId, type MusicState } from './layers'
import { usualMix, type Mix } from './mix'
import type { Mixer } from './mixer'
import { farthestApproach } from './performer'
import { bossSections, energyAt, places, sectionAt, zoneSections } from './sections'
import { placeAt, type Performance, type Place, type Segment, type Takes } from './segments'
import { tracks, zonesPerRealm, type Track } from './trackList'

type Clock = { audio: BaseAudioContext; barPosition: () => number; barsPerSecond: () => number }
type Phase = 'zone' | 'bossOne' | 'bossTwo' | 'afterglow'
type ClimbPlan = { bar: number; climbBar: number; endsAt: number }

const noticeSeconds = 0.3
const silenceSeconds = 0.12
const barsPerPhrase = 4
const beatsPerBar = 4
const bossWoundedAt = 0.45
const varietyOfTakes = 12
const forever = Number.POSITIVE_INFINITY

const anyTake = () => Math.floor(Math.random() * varietyOfTakes)
const otherDeck = (deck: DeckId): DeckId => (deck === 'left' ? 'right' : 'left')

export const createDirector = (state: MusicState, mixer: Mixer, performance: Performance, compiled: Record<string, Pattern[]>, clock: Clock) => {
  let current: Segment
  let trackBefore: Track | undefined
  let phase: Phase = 'zone'
  let playing: { realm: Realm; position: number }
  let busyUntil = 0
  let walk: Segment | undefined
  let isNewRun = false
  let restsUntil = 0
  let onBossEntrance = () => {}
  let heard = { realm: state.realm, position: 0 }
  let climbPlan: ClimbPlan | undefined

  const timeOf = (bar: number) => Math.max(clock.audio.currentTime + 0.005, clock.audio.currentTime + (bar - clock.barPosition()) / clock.barsPerSecond())
  const soonestBar = () => clock.barPosition() + noticeSeconds * clock.barsPerSecond()
  const nextBar = () => Math.ceil(soonestBar())
  const nextBeat = () => Math.ceil(soonestBar() * beatsPerBar) / beatsPerBar
  const nextPhrase = () => {
    const bar = nextBar()
    return bar + ((barsPerPhrase - (placeAt(current, bar) % barsPerPhrase)) % barsPerPhrase)
  }

  const begin = (position: number, place: Place, startsAt: number, deck: DeckId, extras: Partial<Segment> = {}, takes?: Takes): Segment => {
    const setId = state.realm.set.id
    const track = tracks[setId][position]
    const segment = {
      pattern: compiled[setId][position],
      track,
      takes: takes ?? { hook: anyTake(), bass: anyTake(), harmony: anyTake() },
      mix: { ...usualMix, ...track.mix }, groove: track, deck, place, startsAt, endsAt: forever, ...extras,
    }
    performance.add(segment)
    return segment
  }

  const take = (segment: Segment, position: number, nextPhase: Phase) => {
    if (!current || clock.barPosition() >= current.startsAt) trackBefore = current?.track
    current = segment
    phase = nextPhase
    playing = { realm: state.realm, position }
    busyUntil = segment.startsAt
  }

  const mixInto = (place: Place, bar: number, tailBars: number, position = state.zone, endsAt = forever) => {
    const deck = otherDeck(current.deck)
    mixer.decks[current.deck].sweepAway(timeOf(bar - 1), timeOf(bar), timeOf(bar + tailBars))
    current.hookOnlyFrom = bar
    performance.endAllAt(bar + tailBars)
    endWalk(bar)
    mixer.decks[deck].restore(timeOf(bar), 1)
    take(begin(position, place, bar, deck, { leavesOnApproach: true, endsAt }), position, 'zone')
  }

  const isOnClimb = () => state.climb !== null && state.stage === 'travelling' && climbBarAt(state.climb, state.climb.heardAtBar) < barsOfClimb

  const playClimbFrom = (bar: number, climbBar: number) => {
    const island = islandOfClimbBar(climbBar)
    const isOver = climbBar >= barsOfClimb
    const place = isOver ? places.intro : { bar: placeOfClimbBar(climbBar) }
    const endsAt = isOver ? forever : bar + barsLeftInClimbPart(climbBar)
    climbPlan = { bar, climbBar, endsAt }
    if (isNewRun || playing.realm !== state.realm || phase !== 'zone') {
      isNewRun = false
      mixInto(place, bar, 1, island, endsAt)
      return
    }
    const { deck, takes } = current
    performance.endAllAt(bar)
    take(begin(island, place, bar, deck, { leavesOnApproach: true, endsAt }, playing.position === island ? takes : undefined), island, 'zone')
  }

  const followClimb = (climb: ClimbHeard) => {
    const bar = nextBar()
    const planned = climbPlan && bar < climbPlan.endsAt ? Math.min(barsOfClimb, climbPlan.climbBar + bar - climbPlan.bar) : undefined
    if (climb.isHeld && !isNewRun) {
      if (climbPlan && planned === undefined) playClimbFrom(bar, climbPlan.climbBar + bar - climbPlan.bar - barsPerClimbPart)
      return
    }
    const wanted = climbBarAt(climb, bar)
    if (wanted !== planned || isNewRun || playing.realm !== state.realm) playClimbFrom(bar, wanted)
  }

  const endWalk = (bar: number) => {
    if (walk) walk.endsAt = Math.min(walk.endsAt, bar)
    walk = undefined
  }

  const silenceEverything = () => {
    performance.endAllAt(clock.barPosition() + silenceSeconds * clock.barsPerSecond())
    walk = undefined
    mixer.decks.left.cut(clock.audio.currentTime)
    mixer.decks.right.cut(clock.audio.currentTime)
  }

  const dropBoss = () => {
    const bar = nextBar()
    const deck = otherDeck(current.deck)
    silenceEverything()
    onBossEntrance()
    mixer.decks[deck].restore(timeOf(soonestBar() - 0.01), 1)
    const breath = begin(zonesPerRealm, places.breath, bar - 1, deck)
    breath.endsAt = bar
    take(begin(zonesPerRealm, places.bossDrop, bar, deck), zonesPerRealm, 'bossOne')
  }

  const enterPhaseTwo = () => {
    const bar = nextPhrase()
    const { deck, takes, mix, groove } = current
    performance.endAllAt(bar)
    take(begin(zonesPerRealm, places.phaseTwo, bar, deck, { mix, groove }, takes), zonesPerRealm, 'bossTwo')
  }

  const celebrate = () => {
    const bar = Math.max(nextBar(), restsUntil)
    const deck = otherDeck(current.deck)
    const { takes, mix, groove } = current
    silenceEverything()
    mixer.decks[deck].restore(timeOf(bar) - 0.02, 1)
    const flourish = begin(zonesPerRealm, places.flourish, bar, deck, { mix, groove }, takes)
    flourish.endsAt = bar + barsPerPhrase
    take(begin(zonesPerRealm, places.afterglow, bar + barsPerPhrase, deck, { mix, groove }, takes), zonesPerRealm, 'afterglow')
    busyUntil = bar
  }

  const followApproach = () => {
    const isNear = state.stage === 'travelling' && state.approach > farthestApproach
    if (isNear && !walk) {
      const deck = otherDeck(current.deck)
      const bar = nextBeat()
      mixer.decks[deck].restore(timeOf(bar), 1)
      walk = begin(zonesPerRealm, places.walk, bar, deck, { needsApproach: true })
    }
    if (!isNear && walk) endWalk(nextBeat())
    if (state.stage === 'travelling') mixer.decks[current.deck].thin(state.approach * 0.75)
  }

  const start = (fromBar = 0, mix?: Mix, groove?: { swing: number }) => {
    const isBossFight = state.stage === 'fightingBoss'
    const position = isBossFight ? zonesPerRealm : state.zone
    mixer.decks.left.restore(clock.audio.currentTime, 1)
    walk = undefined
    climbPlan = undefined
    const place = isBossFight && fromBar < places.phaseTwo.bar ? { ...places.bossDrop, bar: fromBar } : { bar: fromBar }
    take(begin(position, place, 0, 'left', { leavesOnApproach: !isBossFight, ...(mix ? { mix } : {}), ...(groove ? { groove } : {}) }), position, isBossFight ? 'bossOne' : 'zone')
  }

  const placeInTrack = () => placeAt(current, clock.barPosition())
  const sectionsNow = () => (current.track.isBoss ? bossSections : zoneSections)

  return {
    start,
    update() {
      const position = clock.barPosition()
      if (position < busyUntil) return
      performance.forget(position)
      heard = playing
      if (state.climb && isOnClimb()) return followClimb(state.climb)
      const hasMovedOn = playing.realm !== state.realm || (state.stage === 'travelling' && phase !== 'zone')
      if (isNewRun || hasMovedOn) {
        isNewRun = false
        mixInto(places.intro, nextBar(), 1)
      } else if (state.stage === 'fightingBoss' && phase === 'zone') dropBoss()
      else if (state.stage === 'fightingBoss' && phase === 'bossOne' && state.bossHealth < bossWoundedAt) enterPhaseTwo()
      else if (state.stage === 'bossDefeated' && phase !== 'afterglow') celebrate()
      else if (state.stage === 'travelling' && playing.position !== state.zone) mixInto(places.zoneBuild, nextPhrase(), 1.5)
      else followApproach()
    },
    beginNewRun: () => void (isNewRun = true),
    restUntil: (bar: number) => void (restsUntil = bar),
    whenBossEnters: (listener: () => void) => void (onBossEntrance = listener),
    mix: () => current.mix,
    groove: () => grooveOf(heard.realm, heard.position, heard.position === zonesPerRealm),
    energy: () => energyAt(sectionsNow(), placeInTrack()),
    sectionName: () => sectionAt(sectionsNow(), placeInTrack()),
    placeInTrack,
    swing: () => current.groove.swing,
    trackPlaying: () => (trackBefore && clock.barPosition() + cueLookaheadBars < current.startsAt ? trackBefore : current.track),
    isSettled: () => clock.barPosition() >= busyUntil,
    describe: () => ({ track: current.track.id, phase, place: placeInTrack(), startsAt: current.startsAt }),
  }
}

export type Director = ReturnType<typeof createDirector>
