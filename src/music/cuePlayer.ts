import type { WeaponId } from '../world/arsenal'
import type { SoundCue } from '../world/state'
import { enemySoundsOf } from './enemyVoices'
import { combatOrbits, cueLookaheadBars } from './layers'
import type { Mixer, Openness } from './mixer'
import type { Sound, SoundStage } from './soundStage'
import { combatNoteIn } from './trackList'
import { isTwistSound, soundsOfTwist } from './twistSounds'
import { isTwistVoice, twistVoices } from './twistVoices'
import { createWeaponBudget, type Presence, type WeaponCue } from './weaponBudget'
import { weaponVoices } from './weaponVoices'
import type { EnemyVoiceName } from './genres/enemyVoice'

const levelWithDepth = 4
const levelWithFullDepth = 7

const isWeapon = (voice: string): voice is WeaponId => voice in weaponVoices

const softened = (sounds: Sound[], amount: number) => sounds.map((sound) => ({ ...sound, gain: Number(sound.gain) * amount }))

const soundsOf = ({ weapon, step, level }: WeaponCue, presence: Presence): Sound[] => {
  const voice = weaponVoices[weapon]
  if (presence === 'silent') return []
  if (presence === 'signature') return voice.signature()
  if (presence === 'tick') return voice.tick(step)
  if (level < levelWithDepth) return voice.feature(step)
  return [...voice.feature(step), ...softened(voice.depth(step), level < levelWithFullDepth ? 0.6 : 1)]
}

export const createCuePlayer = (stage: SoundStage, mixer: Mixer, barPosition: () => number) => {
  const budget = createWeaponBudget()
  let waiting: SoundCue[] = []
  let isHeld = false
  let previousPosition = barPosition()

  const perform = ({ voice, bar, step, level = 1, isEvolved = false, isLeading = step === 0 }: SoundCue) => {
    const time = stage.timeOfBar(bar)
    if (isWeapon(voice)) {
      const cue = { weapon: voice, step, level, isEvolved, isLeading }
      stage.play(combatOrbits.weapons, soundsOf(cue, budget.presenceOf(cue, bar)), time)
      return
    }
    if (isTwistVoice(voice)) return stage.play(combatOrbits.effects, twistVoices[voice](combatNoteIn(stage.trackPlaying())), time)
    mixer.makeRoomAt(time)
    if (isTwistSound(voice)) return stage.play(combatOrbits.effects, soundsOfTwist(voice), time)
    stage.play(combatOrbits.enemies, enemySoundsOf(stage.trackPlaying(), voice as EnemyVoiceName, step), time)
  }

  return {
    playCue: (cue: SoundCue) => void waiting.push({ ...cue }),
    performDueCues() {
      const position = barPosition()
      const passed = position - previousPosition
      previousPosition = position
      if (isHeld) {
        waiting.forEach((cue) => (cue.bar += passed))
        return
      }
      const due = waiting.filter(({ bar }) => bar <= position + cueLookaheadBars)
      waiting = waiting.filter(({ bar }) => bar > position + cueLookaheadBars)
      due.forEach(perform)
    },
    setOpenness(openness: Openness) {
      isHeld = openness === 'choosing'
      if (openness === 'defeated') waiting = []
    },
  }
}
