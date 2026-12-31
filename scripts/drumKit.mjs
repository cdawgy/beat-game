import { biquad, fadeEdges, levelUnpitched, loudest, resample, trimSilence } from './shaping.mjs'
import { targetRate } from './waveFiles.mjs'

const applyDecay = (samples, seconds) => samples.map((sample, index) => sample * Math.exp(-Math.max(0, index / targetRate - 0.008) / seconds))

const sweepingBody = ({ sweep: [high, low], falls, decay }, length) => {
  let phase = 0
  return Float64Array.from({ length }, (_, index) => {
    const time = index / targetRate
    phase += (2 * Math.PI * (low + (high - low) * Math.exp(-time / falls))) / targetRate
    return Math.sin(phase) * Math.exp(-time / decay)
  })
}

const recordedLayer = ({ samples, rate }, layer, length) => {
  const step = (rate * (layer.speed ?? 1)) / targetRate
  const trimmed = trimSilence(samples, rate, { seconds: 1, punch: 0.3 })
  let sound = resample(trimmed, step, Math.min(length, Math.floor(trimmed.length / step)))
  if (layer.highpass) sound = biquad(sound, layer.highpass, false)
  if (layer.lowpass) sound = biquad(sound, layer.lowpass, true)
  if (layer.decay) sound = applyDecay(sound, layer.decay)
  const peak = loudest(sound)
  return sound.map((sample) => sample / peak)
}

export const blendDrum = (recipe, layers, read) => {
  const length = Math.floor(recipe.seconds * targetRate)
  const mix = new Float64Array(length)
  for (const layer of layers) {
    const sound = layer.sweep ? sweepingBody(layer, length) : recordedLayer(read(layer), layer, length)
    const delay = Math.floor((layer.delay ?? 0) * targetRate)
    sound.forEach((sample, index) => index + delay < length && (mix[index + delay] += sample * (layer.gain ?? 1)))
  }
  const peak = loudest(mix)
  let shaped = mix.map((sample) => Math.tanh((sample / peak) * recipe.drive))
  if (recipe.lowpass) shaped = biquad(shaped, recipe.lowpass, true)
  if (recipe.bits) shaped = shaped.map((sample) => Math.round(sample * 2 ** (recipe.bits - 1)) / 2 ** (recipe.bits - 1))
  fadeEdges(shaped, 0.0006)
  const gain = levelUnpitched(shaped)
  return shaped.map((sample) => sample * gain)
}
