import { superdough } from '@strudel/web'
import { combatOrbits, roomSize } from './layers'
import { scaleSteps, type Track } from './trackList'

const octaveOfChord = 48
const choirGain = 0.5
const chimeGain = 0.7
const shortestStrikeSeconds = 0.8
const shortestRestrikeSeconds = 4
const overlapSeconds = 0.3
const releaseSeconds = 0.08
const soonestSeconds = 0.03

export const createHushChord = (audio: BaseAudioContext, fader: AudioParam) => {
  let heldUntil = 0
  let isHeld = false

  const strike = ({ tonic, mode }: Track, time: number, seconds: number, attack: number) => {
    const [root, third, fifth] = [0, 2, 4].map((degree) => octaveOfChord + tonic + scaleSteps[mode][degree])
    const held = { orbit: combatOrbits.hush, room: 0.4, roomsize: roomSize, release: overlapSeconds }
    for (const note of [root - 12, fifth - 12, root, third])
      void superdough({ ...held, s: 'choir', note, gain: choirGain, attack, loop: 1, loopBegin: 0.25, loopEnd: 0.85 }, time, seconds)
    for (const note of [root + 12, third + 12, fifth + 12]) void superdough({ ...held, s: 'handChimes', note, gain: chimeGain, attack: 0.003 }, time, seconds)
  }

  return {
    hold(track: Track, time: number, seconds: number) {
      const length = Math.max(seconds, isHeld ? shortestRestrikeSeconds : shortestStrikeSeconds)
      const isRunningOut = heldUntil - time < overlapSeconds && time + seconds > heldUntil + releaseSeconds
      if (isHeld && !isRunningOut) return
      const startsAt = Math.max(time, audio.currentTime + soonestSeconds)
      fader.cancelScheduledValues(time)
      fader.setTargetAtTime(1, time, 0.004)
      strike(track, startsAt, length, isHeld ? overlapSeconds : 0.03)
      heldUntil = time + length
      isHeld = true
    },
    release(time: number) {
      if (!isHeld) return
      isHeld = false
      heldUntil = 0
      fader.cancelScheduledValues(time)
      fader.setTargetAtTime(0, time, releaseSeconds)
    },
  }
}
