import { everyRealm, type Realm } from '../world/realms'
import type { MusicState } from './layers'
import { usualMix, type Mix } from './mix'
import { createSoundStage } from './soundStage'
import { openStudio } from './studio'
import { tracks, zonesPerRealm } from './trackList'
import { describeControls, type Control, type Groove } from './workbenchControls'
import { createWorkbenchSounds } from './workbenchSounds'

export type { Control } from './workbenchControls'
export type Track = { id: string; title: string; subgenre: string; realm: Realm; zone: number; isBoss: boolean }
export type SoundButton = { id: string; group: string; label: string }
export type Workbench = {
  tracks: Track[]
  play(trackId: string, fromBar?: number): Promise<void>
  stop(): void
  barPosition(): number
  sectionName(): string
  controls: Control[]
  setControl(id: string, value: number): void
  soundButtons: SoundButton[]
  playSound(id: string): void
  analyser: AnalyserNode
}

const millisecondsBetweenUpdates = 25
const calmState: MusicState = { realm: everyRealm[0], stage: 'travelling', progress: 0.5, zone: 0, approach: 0, bossHealth: 1, weaponCount: 1, intensity: 0.3, climb: null, aggression: 0.2, motion: 0.6, flow: 0.6, danger: 0 }

const listTracks = (): Track[] =>
  everyRealm.flatMap((realm) =>
    tracks[realm.set.id].map(({ id, isBoss, subgenre }, zone) => ({ id, title: isBoss ? realm.bossName : `${realm.name}, part ${zone + 1}`, subgenre, realm, zone, isBoss })),
  )

export const openWorkbench = async (): Promise<Workbench> => {
  const state = { ...calmState }
  const { audio, strudel, mixer, performance, director, barsPerSecond, barPosition, learnSets } = await openStudio(state, [state.realm.set])
  const library = listTracks()
  const mix: Mix = { ...usualMix }
  const groove: Groove = { tempo: 0, swing: 0 }
  const controls: Control[] = []
  const targets: Record<string, object> = { mix, groove, state }
  let isPlaying = false

  const analyser = new AnalyserNode(audio, { fftSize: 2048 })
  mixer.output.connect(analyser)
  const stage = createSoundStage({ audio, mixer, barPosition, barsPerSecond, swing: () => groove.swing, trackPlaying: director.trackPlaying })
  const { sounds, advance } = createWorkbenchSounds(stage, mixer)

  const refreshControls = () => controls.splice(0, controls.length, ...describeControls(mix, groove, state))

  const settleOn = (track: Track) => {
    const { mix: trackMix, swing } = tracks[track.realm.set.id][track.zone]
    const { start, end, boss } = track.realm.set.tempo
    Object.assign(mix, usualMix, trackMix)
    Object.assign(state, { realm: track.realm, zone: Math.min(track.zone, zonesPerRealm - 1), stage: track.isBoss ? 'fightingBoss' : 'travelling', approach: 0, bossHealth: 1 })
    Object.assign(groove, { swing, tempo: Math.round(track.isBoss ? boss : start + ((end - start) * (track.zone + 0.5)) / zonesPerRealm) })
    refreshControls()
  }

  const halt = () => {
    isPlaying = false
    strudel.stop()
    performance.clear()
  }

  const cue = (track: Track, fromBar: number) => {
    settleOn(track)
    strudel.setCps(groove.tempo / 240)
    director.start(fromBar, mix, groove)
    mixer.apply(state, mix, director.energy(), barsPerSecond())
  }

  cue(library[0], 0)
  performance.clear()
  setInterval(() => {
    if (isPlaying) director.update()
    mixer.apply(state, mix, director.energy(), barsPerSecond())
    advance()
  }, millisecondsBetweenUpdates)

  return {
    tracks: library,
    async play(trackId, fromBar = 0) {
      const track = library.find(({ id }) => id === trackId)
      if (!track) throw new Error(`There is no track called ${trackId}`)
      await learnSets([track.realm.set])
      halt()
      cue(track, fromBar)
      await strudel.scheduler.setPattern(performance.pattern, true)
      isPlaying = true
    },
    stop: halt,
    barPosition: () => (isPlaying ? director.placeInTrack() : 0),
    sectionName: () => (isPlaying ? director.sectionName() : ''),
    controls,
    setControl(id, value) {
      const [target, setting] = id.split('.')
      Object.assign(targets[target], { [setting]: value })
      const control = controls.find((candidate) => candidate.id === id)
      if (control) control.value = value
      if (id === 'groove.tempo') strudel.setCps(value / 240)
    },
    soundButtons: sounds.map(({ id, group, label }) => ({ id, group, label })),
    playSound: (id) => sounds.find((sound) => sound.id === id)?.play(),
    analyser,
  }
}
