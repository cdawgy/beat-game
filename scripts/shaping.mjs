import { targetRate } from './waveFiles.mjs'

const sincHalfWidth = 24

export const loudest = (samples) => samples.reduce((peak, sample) => Math.max(peak, Math.abs(sample)), 0)

const slowestRise = (samples, rate) => {
  const hop = Math.floor(rate * 0.005)
  const swell = Array.from({ length: Math.floor(Math.min(samples.length, rate * 2) / hop) - 1 }, (_, step) => loudnessBetween(samples, step * hop, (step + 2) * hop))
  const half = Math.max(...swell) / 2
  return swell.findIndex((level) => level > half) * hop
}

const loudnessBetween = (samples, from, to) => Math.sqrt(samples.subarray(from, to).reduce((sum, sample) => sum + sample ** 2, 0) / (to - from))

export const trimSilence = (samples, rate, { seconds, onset = 0.03, punch, rise }) => {
  const opening = samples.subarray(0, Math.floor(rate * (seconds + 1.5)))
  const threshold = loudest(opening) * (punch ?? onset)
  const first = Math.max(0, opening.findIndex((sample) => Math.abs(sample) > threshold) - Math.floor(rate * 0.001))
  const excess = rise ? Math.max(0, slowestRise(samples.subarray(first), rate) - Math.floor(rise * rate)) : 0
  return samples.subarray(first + excess)
}

export const resample = (samples, step, length) => {
  const cutoff = Math.min(1, 1 / step) * 0.96
  const reach = Math.ceil(sincHalfWidth / cutoff)
  return Float64Array.from({ length }, (_, index) => {
    const centre = index * step
    let sum = 0
    for (let source = Math.max(0, Math.ceil(centre - reach)); source <= Math.min(samples.length - 1, centre + reach); source++) {
      const distance = source - centre
      const angle = Math.PI * distance * cutoff
      sum += samples[source] * cutoff * (distance === 0 ? 1 : Math.sin(angle) / angle) * (0.5 + 0.5 * Math.cos((Math.PI * distance) / reach))
    }
    return sum
  })
}

export const fadeInSeconds = ({ onset, rise }) => (onset ? 0.012 : rise ? 0.004 : 0.001)

export const fadeEdges = (samples, fadeSeconds) => {
  const fadeIn = Math.floor(targetRate * fadeSeconds)
  const fadeOut = Math.floor(Math.min(targetRate * 0.25, samples.length * 0.3))
  for (let index = 0; index < fadeIn; index++) samples[index] *= index / fadeIn
  for (let index = 0; index < fadeOut; index++) samples[samples.length - 1 - index] *= (index / fadeOut) ** 1.5
}

const loudnessOf = (samples) => {
  const width = Math.min(samples.length, Math.floor(targetRate * 0.25))
  let highest = 0
  for (let start = 0; start + width <= samples.length; start += width / 4) {
    const block = samples.subarray(Math.floor(start), Math.floor(start) + width)
    highest = Math.max(highest, Math.sqrt(block.reduce((sum, sample) => sum + sample ** 2, 0) / block.length))
  }
  return highest
}

export const levelPitched = (samples) => Math.min(0.2 / loudnessOf(samples), 0.95 / loudest(samples))
export const levelUnpitched = (samples) => 0.92 / loudest(samples)

export const ringAt = (samples, { frequency, width, strength }) => {
  const angle = (2 * Math.PI * frequency) / targetRate
  const bandwidth = Math.sin(angle) / (2 * (frequency / width))
  const scale = 1 + bandwidth
  let [input1, input2, output1, output2] = [0, 0, 0, 0]
  return samples.map((sample) => {
    const ringing = (bandwidth * (sample - input2) + 2 * Math.cos(angle) * output1 - (1 - bandwidth) * output2) / scale
    ;[input2, input1, output2, output1] = [input1, sample, output1, ringing]
    return ringing * strength
  })
}

export const biquad = (samples, frequency, isLowpass, rate = targetRate) => {
  const angle = (2 * Math.PI * frequency) / rate
  const cosine = Math.cos(angle)
  const slope = Math.sin(angle) / Math.SQRT2
  const edge = isLowpass ? 1 - cosine : 1 + cosine
  const middle = isLowpass ? edge : -edge
  let [input1, input2, output1, output2] = [0, 0, 0, 0]
  return samples.map((sample) => {
    const output = ((edge / 2) * (sample + input2) + middle * input1 + 2 * cosine * output1 - (1 - slope) * output2) / (1 + slope)
    ;[input2, input1, output2, output1] = [input1, sample, output1, output]
    return output
  })
}
