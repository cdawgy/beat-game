import { existsSync, mkdirSync, rmSync, writeFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { blendDrum } from './drumKit.mjs'
import { drumRecipes } from './drumRecipes.mjs'
import { noteName, resolvePitch } from './pitch.mjs'
import { choir, libraries, pitched, unpitched } from './recordings.mjs'
import { biquad, fadeEdges, fadeInSeconds, levelPitched, levelUnpitched, resample, ringAt, trimSilence } from './shaping.mjs'
import { readRecording, targetRate, writeRecording } from './waveFiles.mjs'

const downloads = process.argv[2]
if (!downloads) throw new Error('Usage: node scripts/prepareSamples.mjs <empty folder for the raw recordings>')

const output = resolve(dirname(fileURLToPath(import.meta.url)), '../public/samples')
const parallelDownloads = 12

const listRecordings = ({ name, path, notes, takes, from }) =>
  (notes ?? takes).split(' ').map((label) => {
    const source = `${path.replace('*', decodeURIComponent(label))}.wav`
    return { label, source, address: libraries[from] + source.split('/').map(encodeURIComponent).join('/'), file: join(downloads, `${from}_${name}_${label.replace(/[^\w#]/g, '_')}.wav`) }
  })

const download = async ({ address, file }) => {
  if (existsSync(file)) return
  const response = await fetch(address)
  if (!response.ok) throw new Error(`${response.status} for ${address}`)
  writeFileSync(file, Buffer.from(await response.arrayBuffer()))
}

const recordingAt = ({ from, path }) => {
  const source = `${path}.wav`
  return { address: libraries[from] + source.split('/').map(encodeURIComponent).join('/'), file: join(downloads, `${from}_kit_${source.replace(/[^\w#.]/g, '_')}`) }
}
const drumRecordings = drumRecipes.flatMap(({ takes }) => takes.flat()).filter(({ path }) => path).map(recordingAt)

const downloadEverything = async (recordings) => {
  const waiting = [...recordings]
  const work = async () => {
    while (waiting.length) await download(waiting.shift())
  }
  await Promise.all(Array.from({ length: parallelDownloads }, work))
}

const prepare = ({ samples, rate }, instrument, tuning, level) => {
  const step = (rate * tuning) / targetRate
  const prepared = resample(samples, step, Math.floor(Math.min(instrument.seconds * targetRate, samples.length / step)))
  fadeEdges(prepared, fadeInSeconds(instrument))
  const gain = level(prepared)
  return prepared.map((sample) => sample * gain)
}

const singTogether = (samples, rate, cents) => {
  const length = Math.floor(choir.seconds * targetRate)
  const voices = choir.ensemble.map((singer) => ({ delay: Math.floor(singer.delay * targetRate), sound: resample(samples, (rate * 2 ** ((singer.cents - cents) / 1200)) / targetRate, length) }))
  const together = Float64Array.from({ length }, (_, index) => voices.reduce((sum, { delay, sound }) => sum + (sound[index - delay] ?? 0), 0))
  const sung = choir.formants.map((formant) => ringAt(together, formant))
  const swell = Math.floor(choir.breath * targetRate)
  const voiced = together.map((sample, index) => (sung.reduce((sum, band) => sum + band[index], 0) + sample * 0.04) * Math.min(1, index / swell))
  fadeEdges(voiced, 0.012)
  const gain = levelPitched(voiced)
  return voiced.map((sample) => sample * gain)
}

const prepareChoir = (map) => {
  map.choir = {}
  let total = 0
  for (const singer of choir.singers) {
    const instrument = pitched.find(({ name }) => name === singer.name)
    const { file } = listRecordings(instrument).find(({ label }) => label === singer.label)
    const { samples, rate } = readRecording(file)
    const trimmed = trimSilence(samples, rate, instrument)
    const { midi, cents } = resolvePitch(instrument, singer.label, trimmed, rate)
    const path = `choir/${noteName(midi)}.wav`
    total += writeRecording(join(output, path), singTogether(trimmed, rate, cents))
    map.choir[noteName(midi)] = path
  }
  return total
}

const prepareEverything = () => {
  const map = {}
  let total = 0
  for (const instrument of pitched) {
    map[instrument.name] = {}
    const pitches = []
    for (const { label, file } of listRecordings(instrument)) {
      const { samples, rate } = readRecording(file)
      const trimmed = trimSilence(samples, rate, instrument)
      const { midi, cents } = resolvePitch(instrument, label, trimmed, rate)
      const path = `${instrument.name}/${noteName(midi)}.wav`
      total += writeRecording(join(output, path), prepare({ samples: trimmed, rate }, instrument, 2 ** (-cents / 1200), levelPitched))
      map[instrument.name][noteName(midi)] = path
      pitches.push(`${noteName(midi)}${cents < 0 ? '' : '+'}${cents.toFixed(0)}`)
    }
    console.log(instrument.name, pitches.join(' '))
  }
  for (const instrument of unpitched) {
    map[instrument.name] = listRecordings(instrument).map(({ file }, take) => {
      const { samples, rate } = readRecording(file)
      const path = `${instrument.name}/${take}.wav`
      total += writeRecording(join(output, path), prepare({ samples: trimSilence(instrument.highpass ? biquad(samples, instrument.highpass, false, rate) : samples, rate, instrument), rate }, instrument, 1, levelUnpitched))
      return path
    })
  }
  for (const recipe of drumRecipes) {
    map[recipe.name] = recipe.takes.map((layers, take) => {
      const path = `${recipe.name}/${take}.wav`
      total += writeRecording(join(output, path), blendDrum(recipe, layers, (layer) => readRecording(recordingAt(layer).file)))
      return path
    })
  }
  total += prepareChoir(map)
  writeFileSync(join(output, 'strudel.json'), JSON.stringify(map, null, 2))
  console.log(`${(total / 1e6).toFixed(1)} MB in ${Object.keys(map).length} instruments`)
}

const creditedInstruments = (library) => [...pitched, ...unpitched].filter(({ from }) => from === library).map(({ name }) => name).join(', ')

const writeCredits = () =>
  writeFileSync(
    join(output, 'CREDITS.md'),
    `# Sample credits

Every recording here comes from two sample libraries released under the CC0 1.0 Universal public domain dedication (https://creativecommons.org/publicdomain/zero/1.0/).

- **Versilian Community Sample Library (VCSL)** by Versilian Studios LLC, Sam Gossner. https://github.com/sgossner/VCSL. Used for: ${creditedInstruments('vcsl')}.
- **VSCO 2: Community Edition** by Versilian Studios LLC, Sam Gossner, and Ivy Audio, Simon Dalzell. https://github.com/sgossner/VSCO-2-CE. Used for: ${creditedInstruments('vsco')}.

The drum kit (${drumRecipes.map(({ name }) => name).join(', ')}) is made from VCSL drum hits, layered, filtered and saturated. The kicks and some snares also hold a short falling sine wave for weight.

The choir is not a recording of singers. It is the string sections of VSCO 2, layered and shaped with vowel formants.

The recordings were mixed to mono, trimmed, tuned, levelled and resampled to 32 kHz by \`scripts/prepareSamples.mjs\`.
`,
  )

mkdirSync(downloads, { recursive: true })
await downloadEverything([...[...pitched, ...unpitched].flatMap(listRecordings), ...drumRecordings])
rmSync(output, { recursive: true, force: true })
mkdirSync(output, { recursive: true })
prepareEverything()
writeCredits()
