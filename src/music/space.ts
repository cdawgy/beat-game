const hallSeconds = 1.9
const hallPreDelay = 0.018
const echoFeedback = 0.42

const buildHall = (audio: BaseAudioContext) => {
  const length = Math.floor(audio.sampleRate * hallSeconds)
  const response = audio.createBuffer(2, length, audio.sampleRate)
  for (let channel = 0; channel < 2; channel++) {
    const samples = response.getChannelData(channel)
    let smooth = 0
    for (let index = 0; index < length; index++) {
      const age = index / length
      smooth += (0.75 - age * 0.6) * (Math.random() * 2 - 1 - smooth)
      samples[index] = smooth * Math.exp(-age * 6)
    }
  }
  return response
}

export const createSpace = (audio: BaseAudioContext, destination: AudioNode) => {
  const wet = new GainNode(audio)
  wet.connect(destination)

  const hall = new GainNode(audio)
  const preDelay = new DelayNode(audio, { delayTime: hallPreDelay })
  const convolver = new ConvolverNode(audio, { buffer: buildHall(audio) })
  hall.connect(new BiquadFilterNode(audio, { type: 'highpass', frequency: 260 })).connect(preDelay).connect(convolver).connect(wet)

  const echo = new GainNode(audio)
  const echoSend = echo.gain
  const delay = new DelayNode(audio, { maxDelayTime: 1.5, delayTime: 0.34 })
  const tone = new BiquadFilterNode(audio, { type: 'bandpass', frequency: 1500, Q: 0.4 })
  const feedback = new GainNode(audio, { gain: echoFeedback })
  echo.connect(delay).connect(tone).connect(wet)
  tone.connect(feedback).connect(delay)

  return { hall: hall as AudioNode, echo: echo as AudioNode, wet: wet.gain, echoTime: delay.delayTime, echoSend }
}

export type Space = ReturnType<typeof createSpace>
