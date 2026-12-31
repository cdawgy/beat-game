import { getSuperdoughAudioController } from '@strudel/web'
import { orbitOf, roles, type DeckId, type Role } from './layers'
import type { Space } from './space'
import type { Strip } from './strips'

const openHighpass = 15
const sweptHighpass = 900

export const createDeckMixer = (audio: BaseAudioContext, id: DeckId, strips: Record<Role, Strip>, space: Space) => {
  const controller = getSuperdoughAudioController()
  const channels = roles.map((role, index) => {
    const { output } = controller.getOrbit(orbitOf(id, index + 1), [0, 1])
    const highpass = new BiquadFilterNode(audio, { type: 'highpass', frequency: openHighpass, Q: 0.8 })
    const level = new GainNode(audio)
    output.disconnect()
    output.connect(highpass).connect(level).connect(strips[role].input)
    return { highpass: highpass.frequency, level: level.gain, node: level }
  })
  const hookThrow = new GainNode(audio, { gain: 0 })
  channels[roles.indexOf('hook')].node.connect(hookThrow).connect(space.echo)

  return {
    restore(time: number, volume: number) {
      channels.forEach(({ highpass, level }) => {
        highpass.cancelScheduledValues(time)
        highpass.setValueAtTime(openHighpass, time)
        level.cancelScheduledValues(time)
        level.setValueAtTime(volume, time)
      })
      hookThrow.gain.cancelScheduledValues(time)
      hookThrow.gain.setValueAtTime(0, time)
    },
    sweepAway(from: number, until: number, goneBy: number) {
      channels.forEach(({ highpass, level }) => {
        highpass.setValueAtTime(openHighpass * 2, from)
        highpass.exponentialRampToValueAtTime(sweptHighpass, until)
        level.setTargetAtTime(0, until, (goneBy - until) / 3)
      })
      hookThrow.gain.setTargetAtTime(0.7, until - 0.25, 0.05)
      hookThrow.gain.setTargetAtTime(0, goneBy, 0.2)
    },
    thin(amount: number) {
      const cutoff = openHighpass * (sweptHighpass / openHighpass) ** amount
      channels.forEach(({ highpass }) => highpass.setTargetAtTime(cutoff, audio.currentTime, 0.15))
    },
    cut(time: number) {
      channels.forEach(({ level }) => level.setTargetAtTime(0, time, 0.012))
    },
  }
}

export type DeckMixer = ReturnType<typeof createDeckMixer>
