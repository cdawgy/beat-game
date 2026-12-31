const noteNames = ['c', 'db', 'd', 'eb', 'e', 'f', 'gb', 'g', 'ab', 'a', 'bb', 'b']
const pitchClasses = { C: 0, 'C#': 1, D: 2, 'D#': 3, E: 4, F: 5, 'F#': 6, G: 7, 'G#': 8, A: 9, 'A#': 10, B: 11 }

const similarity = (samples, lag, width) => {
  let product = 0
  let energy = 0
  for (let index = 0; index < width; index++) {
    product += samples[index] * samples[index + lag]
    energy += samples[index] ** 2 + samples[index + lag] ** 2
  }
  return energy ? (2 * product) / energy : 0
}

const measurePitch = (samples, rate) => {
  const attempts = [0.12, 0.3, 0.6].map((seconds) => measurePitchAt(samples, rate, Math.floor(rate * seconds))).filter(Boolean)
  return attempts.find(({ clarity }) => clarity > 0.88) ?? attempts.reduce((best, attempt) => (attempt.clarity > best.clarity ? attempt : best))
}

const measurePitchAt = (samples, rate, start) => {
  const longestLag = Math.floor(rate / 27)
  if (start + longestLag * 3 > samples.length) return null
  const window = samples.subarray(start, start + longestLag * 4)
  const width = window.length - longestLag - 1
  const scores = new Float64Array(longestLag)
  for (let lag = Math.floor(rate / 4500); lag < longestLag; lag++) scores[lag] = similarity(window, lag, width)
  const firstDip = scores.findIndex((score, lag) => lag > rate / 4500 && score < 0)
  const peaks = []
  for (let lag = Math.max(1, firstDip); lag < longestLag - 1; lag++) if (scores[lag] > scores[lag - 1] && scores[lag] >= scores[lag + 1]) peaks.push(lag)
  const best = Math.max(...peaks.map((lag) => scores[lag]))
  const lag = peaks.find((peak) => scores[peak] > best * 0.92)
  const [before, at, after] = [scores[lag - 1], scores[lag], scores[lag + 1]]
  const exactLag = lag + (before - after) / (2 * (before - 2 * at + after))
  return { midi: 69 + 12 * Math.log2(rate / exactLag / 440), clarity: best }
}

const midiFromLabel = (label) => {
  const [, pitchClass, octave] = label.match(/(?:^|_)([A-G]#?)(\d)/) ?? []
  return pitchClass ? pitchClasses[pitchClass] + (Number(octave) + 2) * 12 : null
}
export const noteName = (midi) => noteNames[midi % 12] + (Math.floor(midi / 12) - 1)

export const resolvePitch = ({ name, knownPitches }, label, trimmed, rate) => {
  if (knownPitches?.[label]) {
    const [midi, cents] = knownPitches[label]
    return { midi, cents }
  }
  const { midi: measured, clarity } = measurePitch(trimmed, rate)
  const midi = midiFromLabel(label)
  const difference = measured - midi
  const octaves = Math.round(difference / 12)
  const cents = (difference - octaves * 12) * 100
  if (octaves) console.log(`  ${name} ${label}: strongest repetition is ${octaves} octave away, keeping ${noteName(midi)} (clarity ${clarity.toFixed(2)})`)
  if (Math.abs(cents) > 50) throw new Error(`${name} ${label} sounds ${Math.round(cents)} cents away from ${noteName(midi)}`)
  return { midi, cents }
}
