import type { Realm } from '../world/realms'
import type { MusicState } from './layers'
import type { Openness } from './mixer'
import { createSoundEffects } from './soundEffects'
import { openStudio } from './studio'

export type { MusicState } from './layers'

const secondsBetweenMixUpdates = 0.05

const tempoOf = ({ realm, stage, progress }: MusicState) => {
  const { start, end, boss } = realm.set.tempo
  return stage === 'travelling' ? start + (end - start) * progress : boss
}

const setsOf = (realms: Realm[]) => realms.map(({ set }) => set)

export const startMusic = async (state: MusicState, realms: Realm[]) => {
  const { audio, strudel, mixer, performance, director, barsPerSecond, barPosition, heardPosition, learnSets } = await openStudio(state, setsOf(realms))
  const followTempo = () => strudel.setCps(tempoOf(state) / 240)
  const applyMix = () => {
    mixer.apply(state, director.mix(), director.energy(), barsPerSecond())
    mixer.followMood(state.mood ?? null, barsPerSecond(), director.trackPlaying())
  }
  followTempo()
  director.start()
  applyMix()
  await strudel.scheduler.setPattern(performance.pattern, true)

  const { advance, setOpenness: setEffectsOpenness, playBossEntrance, ...effects } = createSoundEffects({
    audio, mixer, barPosition, barsPerSecond, swing: director.swing, trackPlaying: director.trackPlaying,
  })
  director.whenBossEnters(playBossEntrance)
  let lastMixUpdate = 0
  let lastBar = 0
  const conduct = () => {
    director.update()
    const bar = Math.floor(barPosition())
    if (bar === lastBar || !director.isSettled()) return
    lastBar = bar
    followTempo()
  }

  return {
    update() {
      conduct()
      advance()
      if (audio.currentTime - lastMixUpdate < secondsBetweenMixUpdates) return
      lastMixUpdate = audio.currentTime
      applyMix()
    },
    barPosition: heardPosition,
    ...effects,
    setOpenness(openness: Openness) {
      mixer.setOpenness(openness)
      setEffectsOpenness(openness)
    },
    prepareFor: (realmsAhead: Realm[]) => learnSets(setsOf(realmsAhead)),
    beginNewRun: director.beginNewRun,
    setVolumes: mixer.setVolumes,
    toggleMute: mixer.toggleMute,
    fallSilentUntil(bar: number) {
      const seconds = (bar - heardPosition()) / barsPerSecond()
      director.restUntil(bar)
      mixer.fallSilent(seconds)
      return seconds
    },
    freeze: () => audio.suspend(),
    unfreeze: () => audio.resume(),
    output: mixer.output,
    describe: director.describe,
    groove: director.groove,
  }
}

export type MusicPlayer = Awaited<ReturnType<typeof startMusic>>
