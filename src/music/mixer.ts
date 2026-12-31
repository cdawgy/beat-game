import { getSuperdoughAudioController, superdough } from '@strudel/web'
import { createDeckMixer } from './decks'
import { combatOrbits, crowding, roles, roomSize, share, type DeckId, type MusicState, type Role } from './layers'
import type { Mix } from './mix'
import { createPhaseMix } from './phaseMix'
import { createSpace } from './space'
import { createStrip, type Strip } from './strips'

export type Volumes = { master: number; music: number; weapons: number; effects: number }
export type Openness = 'open' | 'choosing' | 'defeated'

const cutoffOf: Record<Openness, number> = { open: 20000, choosing: 700, defeated: 320 }
const masterVolume = 0.85
const musicVolume = 0.5
const enemyVolume = 0.74
const weaponVolume = 0.3
const effectVolume = 0.8
const impactVolume = 0.42
const glideSeconds = 0.12
const melodicRoles: Role[] = ['tops', 'hook', 'pads', 'effects']

const cutoffBetween = (muffled: number, open: number, amount: number) => muffled * (open / muffled) ** amount

export const buildRooms = (audio: BaseAudioContext) =>
  Promise.all(Object.values(combatOrbits).map((orbit) => superdough({ s: 'sine', gain: 0, room: 0.1, roomsize: roomSize, orbit }, audio.currentTime + 0.1, 0.02)))

export const createMixer = (audio: BaseAudioContext) => {
  const master = new GainNode(audio, { gain: masterVolume })
  const limiter = new DynamicsCompressorNode(audio, { threshold: -6, knee: 5, ratio: 16, attack: 0.002, release: 0.14 })
  const curtain = new BiquadFilterNode(audio, { type: 'lowpass', frequency: cutoffOf.open, Q: 0.5 })
  const music = new GainNode(audio, { gain: musicVolume })
  const flinch = new GainNode(audio)
  const courtesy = new GainNode(audio)
  const sweep = new BiquadFilterNode(audio, { type: 'lowpass', frequency: audio.sampleRate / 2, Q: 0.5 })
  music.connect(sweep).connect(flinch).connect(curtain).connect(courtesy).connect(limiter).connect(master).connect(audio.destination)

  const rhythmGroup = new GainNode(audio)
  const melodicGroup = new GainNode(audio)
  rhythmGroup.connect(music)
  melodicGroup.connect(music)
  const space = createSpace(audio, melodicGroup)
  const strips = Object.fromEntries(roles.map((role) => [role, createStrip(audio, role, space, melodicRoles.includes(role) ? melodicGroup : rhythmGroup)])) as Record<Role, Strip>
  const decks = { left: createDeckMixer(audio, 'left', strips, space), right: createDeckMixer(audio, 'right', strips, space) } satisfies Record<DeckId, unknown>

  const openCombatChannel = (orbitNumber: number, destination: AudioNode, volume: number, ...filters: BiquadFilterNode[]) => {
    const { output } = getSuperdoughAudioController().getOrbit(orbitNumber, [0, 1])
    const fader = new GainNode(audio, { gain: volume })
    output.disconnect()
    filters.reduce((source: AudioNode, filter) => source.connect(filter), output).connect(fader).connect(destination)
    return fader.gain
  }
  const weaponTone = new BiquadFilterNode(audio, { type: 'lowpass', frequency: 7000, Q: 0.5 })
  const enemies = openCombatChannel(combatOrbits.enemies, curtain, enemyVolume)
  const weapons = openCombatChannel(combatOrbits.weapons, curtain, weaponVolume, new BiquadFilterNode(audio, { type: 'highpass', frequency: 170, Q: 0.6 }), weaponTone)
  const effects = openCombatChannel(combatOrbits.effects, limiter, effectVolume)
  const impacts = openCombatChannel(combatOrbits.impacts, curtain, impactVolume, new BiquadFilterNode(audio, { type: 'highpass', frequency: 95, Q: 0.6 }))
  const heartbeat = openCombatChannel(combatOrbits.heartbeat, rhythmGroup, 0)
  const phaseMix = createPhaseMix(audio, strips, sweep.frequency, openCombatChannel(combatOrbits.hush, music, 0))
  let isMuted = false
  let volumes: Volumes = { master: 1, music: 1, weapons: 1, effects: 1 }
  let sidechain = 1

  const glide = (parameter: AudioParam, target: number, seconds = glideSeconds) => parameter.setTargetAtTime(target, audio.currentTime, seconds)

  const settleMaster = () => glide(master.gain, isMuted ? 0 : masterVolume * volumes.master, 0.03)

  return {
    decks,
    followMood: phaseMix.follow,
    setVolumes(wanted: Volumes) {
      volumes = wanted
      settleMaster()
      glide(music.gain, musicVolume * volumes.music)
      glide(effects, effectVolume * volumes.effects)
    },
    apply(state: MusicState, mix: Mix, energy: number, barsPerSecond: number) {
      const crowd = crowding(state)
      sidechain = mix.sidechain
      for (const role of ['drums', 'tops', 'sub', 'bass', 'effects'] as const) glide(strips[role].fader, mix.volume * mix[role])
      glide(strips.pads.fader, mix.volume * mix.pads * (1 - 0.6 * crowd * energy))
      glide(strips.hook.fader, mix.volume * mix.hook * (1 - 0.2 * state.danger))
      glide(strips.hook.brightness, mix.brightness * cutoffBetween(18000, 900, state.danger))
      glide(strips.pads.brightness, mix.brightness * 18000)
      glide(strips.drums.brightness, mix.brightness * 18000)
      glide(strips.tops.brightness, mix.brightness * 18000)
      glide(strips.bass.brightness, mix.brightness * cutoffBetween(5200, 16000, Math.max(state.intensity, state.aggression)))
      glide(space.wet, mix.reverb * (1 - 0.6 * crowd))
      glide(space.echoSend, mix.echo)
      glide(enemies, enemyVolume * volumes.effects * mix.enemies)
      glide(weapons, weaponVolume * volumes.weapons * (0.55 + 0.45 * energy))
      glide(impacts, impactVolume * volumes.effects * (1 - 0.35 * crowd))
      glide(weaponTone.frequency, cutoffBetween(7500, 4200, crowd))
      glide(heartbeat, share(0, 0.6, state.danger))
      const dottedEighth = 3 / 16 / barsPerSecond
      if (Math.abs(space.echoTime.value - dottedEighth) > 0.002) space.echoTime.setValueAtTime(dottedEighth, audio.currentTime)
    },
    pumpAt(time: number, strength: number, barsPerSecond: number) {
      const recovery = 0.055 / barsPerSecond
      for (const role of roles) {
        const { duck, duckDepth } = strips[role]
        if (!duckDepth) continue
        duck.setTargetAtTime(1 - Math.min(0.97, duckDepth * strength * sidechain), Math.max(audio.currentTime, time - 0.002), 0.003)
        duck.setTargetAtTime(1, time + recovery * 0.45, recovery * 0.55)
      }
    },
    flinchFrom(strength: number) {
      const { gain } = flinch
      const now = audio.currentTime
      gain.cancelScheduledValues(now)
      gain.setTargetAtTime(1 - 0.75 * strength * volumes.effects, now, 0.012)
      gain.setTargetAtTime(1, now + 0.12 + 0.12 * strength, 0.12)
    },
    makeRoomAt(time: number) {
      const step = (group: GainNode, depth: number) => {
        group.gain.setTargetAtTime(1 - depth * volumes.effects, Math.max(audio.currentTime, time - 0.01), 0.008)
        group.gain.setTargetAtTime(1, time + 0.12, 0.07)
      }
      step(melodicGroup, 0.6)
      step(rhythmGroup, 0.2)
    },
    standAside(share: number, seconds: number) {
      const { gain } = courtesy
      const now = audio.currentTime
      gain.cancelScheduledValues(now)
      gain.setTargetAtTime(share, now, 0.09)
      gain.setTargetAtTime(1, now + seconds, 0.5)
    },
    fallSilent(seconds: number) {
      const { gain } = courtesy
      const now = audio.currentTime
      gain.cancelScheduledValues(now)
      gain.setTargetAtTime(0, now, 0.03)
      gain.setValueAtTime(1, now + seconds)
    },
    toggleMute() {
      isMuted = !isMuted
      settleMaster()
    },
    setOpenness: (openness: Openness) => glide(curtain.frequency, cutoffOf[openness]),
    output: master as AudioNode,
  }
}

export type Mixer = ReturnType<typeof createMixer>
