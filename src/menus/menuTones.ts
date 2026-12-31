import { currentSettings } from '../profile/profile'

const loudest = 0.09

export const createMenuTones = () => {
  let audio: AudioContext | undefined

  const chime = (frequency: number, seconds: number, strength: number) => {
    const { masterVolume, effectsVolume } = currentSettings()
    const gain = loudest * strength * masterVolume * effectsVolume
    if (!navigator.userActivation?.hasBeenActive || gain < 0.0001) return
    audio ??= new AudioContext()
    const start = audio.currentTime
    const tone = new OscillatorNode(audio, { type: 'triangle', frequency })
    const envelope = new GainNode(audio, { gain: 0 })
    envelope.gain.setValueAtTime(0, start)
    envelope.gain.linearRampToValueAtTime(gain, start + 0.006)
    envelope.gain.exponentialRampToValueAtTime(0.0001, start + seconds)
    tone.connect(envelope).connect(audio.destination)
    tone.start(start)
    tone.stop(start + seconds)
  }

  return {
    playHover: () => chime(880, 0.07, 0.35),
    playSelect: () => {
      chime(659.25, 0.22, 1)
      chime(987.77, 0.3, 0.7)
    },
  }
}
