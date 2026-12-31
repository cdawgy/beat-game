import type { Role } from './layers'
import type { Space } from './space'

type StripPlan = { highpass: number; lowpass?: number; warmth: number; sparkle?: number; duck: number; hall: number; echo: number; isMono?: boolean }

const plans: Record<Role, StripPlan> = {
  drums: { highpass: 30, warmth: 1.5, sparkle: 4, duck: 0, hall: 0.05, echo: 0 },
  tops: { highpass: 320, warmth: 1, sparkle: 2, duck: 0.15, hall: 0.04, echo: 0 },
  sub: { highpass: 26, lowpass: 150, warmth: 1.6, duck: 0.75, hall: 0, echo: 0, isMono: true },
  bass: { highpass: 105, warmth: 1.3, duck: 0.7, hall: 0.03, echo: 0 },
  hook: { highpass: 200, warmth: 1, duck: 0.35, hall: 0.22, echo: 0.14 },
  pads: { highpass: 230, warmth: 1, duck: 0.6, hall: 0.3, echo: 0.05 },
  effects: { highpass: 60, warmth: 1, duck: 0.2, hall: 0.25, echo: 0 },
}

const curvePoints = 2049
const saturation = (drive: number) =>
  Float32Array.from({ length: curvePoints }, (_, index) => {
    const input = (index / (curvePoints - 1)) * 2 - 1
    return Math.tanh(input * drive) / Math.tanh(drive)
  })

export const createStrip = (audio: BaseAudioContext, role: Role, space: Space, destination: AudioNode) => {
  const plan = plans[role]
  const input = new GainNode(audio, plan.isMono ? { channelCount: 1, channelCountMode: 'explicit' } : {})
  const highpass = new BiquadFilterNode(audio, { type: 'highpass', frequency: plan.highpass, Q: 0.7 })
  const lowpass = new BiquadFilterNode(audio, { type: 'lowpass', frequency: plan.lowpass ?? 20000, Q: 0.6 })
  const shine = new BiquadFilterNode(audio, { type: 'highshelf', frequency: 4200, gain: plan.sparkle ?? 0 })
  const duck = new GainNode(audio)
  const phaseLevel = new GainNode(audio)
  const fader = new GainNode(audio, { gain: 0 })
  const warmed = plan.warmth > 1 ? highpass.connect(new WaveShaperNode(audio, { curve: saturation(plan.warmth) })) : highpass
  input.connect(highpass)
  warmed.connect(shine).connect(lowpass).connect(duck).connect(phaseLevel).connect(fader).connect(destination)
  if (plan.hall) fader.connect(new GainNode(audio, { gain: plan.hall })).connect(space.hall)
  if (plan.echo) fader.connect(new GainNode(audio, { gain: plan.echo })).connect(space.echo)
  return { input: input as AudioNode, brightness: lowpass.frequency, duck: duck.gain, duckDepth: plan.duck, phaseLevel: phaseLevel.gain, fader: fader.gain }
}

export type Strip = ReturnType<typeof createStrip>
