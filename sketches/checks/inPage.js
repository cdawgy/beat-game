import { createParam, initStrudel, setLogger } from '@strudel/web'
import { stepsPerBar } from '../../src/world/rhythm'
import { roles } from '../../src/music/layers'
import { bossSections, sectionAt, zoneSections } from '../../src/music/sections'

const scoreMarks = ['needs', 'near', 'gone', 'pump', 'rises']
const synths = ['sine', 'sin', 'triangle', 'tri', 'square', 'sqr', 'sawtooth', 'saw', 'supersaw', 'pulse', 'sbd', 'white', 'pink', 'brown', 'crackle']
const quietMoods = ['calm', 'still', 'noFlow']
const unpitchedRoles = ['drums', 'tops', 'effects']
const choiceTurns = [0, 1, 2]
const needed = { drums: ['drums'], bass: ['sub', 'bass'], hook: ['hook'] }
const parts = { kick: ['drums', /kick/i], snare: ['drums', /snare|clap/i], hats: ['tops', /./], bass: ['bass', /./], hook: ['hook', /./] }
const fullestSections = ['drop', 'second']
const mostSuggestedSteps = 10
const quietestShare = 0.08
const passingBars = 0.18
const farthestSemitones = 9
const letters = { c: 0, d: 2, e: 4, f: 5, g: 7, a: 9, b: 11 }

const gameScores = async (folder) => {
  const { genreIds } = await import('../../src/music/genres/genreList')
  if (!genreIds.includes(folder)) throw new Error(`${folder} is not in src/music/genres/genreList.ts (it has ${genreIds.join(', ')})`)
  const set = Object.values(await import(`../../src/music/genres/${folder}/set.ts`)).find((value) => value?.travel)
  if (!set) throw new Error(`src/music/genres/${folder}/set.ts exports no track set`)
  const { everyRealm } = await import('../../src/world/realms')
  if (!everyRealm.some((realm) => realm.set.id === set.id)) everyRealm.push({ set })
  const { tracks, scaleSteps } = await import('../../src/music/trackList')
  if (!tracks[set.id]) throw new Error(`trackList.ts made no tracks for ${folder}`)
  const { loadScore } = await import('../../src/music/scores')
  const { checkGroove } = await import('../../src/music/checkGroove')
  return { tracks: tracks[set.id], scaleSteps, loadScore, checkGroove }
}

const createCompiler = async () => {
  let compiled
  let failure
  scoreMarks.forEach(createParam)
  const strudel = await initStrudel({ audioContext: new AudioContext(), editPattern: (pattern) => (compiled = pattern), onEvalError: (error) => (failure = error) })
  setLogger(() => {})
  return async (score) => {
    compiled = undefined
    failure = undefined
    await strudel.evaluate(score, false)
    if (!compiled) throw failure ?? new Error('The score produced no pattern')
    return compiled
  }
}

const midiOf = (note) => {
  if (typeof note !== 'string') return Number(note)
  const [, letter, accidentals, octave = 3] = /^([a-g])([#sb]*)(-?\d+)?$/i.exec(note) ?? []
  return letter ? (Number(octave) + 1) * 12 + letters[letter.toLowerCase()] + [...accidentals].reduce((total, sign) => total + (sign === 'b' ? -1 : 1), 0) : NaN
}
const named = (midi) => `${['C', 'C#', 'D', 'Eb', 'E', 'F', 'F#', 'G', 'Ab', 'A', 'Bb', 'B'][((Math.round(midi) % 12) + 12) % 12]}${Math.floor(midi / 12) - 1}`
const roleOf = (hap) => roles[Number(hap.value.orbit) - 1]
const onsetsIn = (pattern, bar, controls) => {
  try {
    return pattern.queryArc(bar, bar + 1, { ...controls, propagateExceptions: true }).filter((hap) => hap.whole && hap.part.begin.valueOf() === hap.whole.begin.valueOf())
  } catch (error) {
    throw new Error(`the score throws in bar ${bar}: ${error.message}`)
  }
}

const loudnessOfSteps = (haps, [role, sounds]) => {
  const loudness = Array.from({ length: stepsPerBar }, () => 0)
  for (const hap of haps) {
    if (roleOf(hap) !== role || !sounds.test(String(hap.value.s))) continue
    const step = (hap.whole.begin.valueOf() % 1) * stepsPerBar
    if (Number.isInteger(step)) loudness[step] += Number(hap.value.gain ?? 0.8) * Number(hap.value.velocity ?? 1)
  }
  return loudness
}

const suggestedGroove = (pattern, sections) => {
  const bars = sections.flatMap(({ name, bars }) => Array(bars).fill(name)).flatMap((name, bar) => (fullestSections.includes(name) ? [bar] : []))
  const haps = bars.flatMap((bar) => pattern.queryArc(bar, bar + 1))
  return Object.fromEntries(
    Object.entries(parts).map(([part, heard]) => [part, loudnessOfSteps(haps, heard).map((loudness, step) => ({ loudness, step })).filter(({ loudness }, _, all) => loudness > 0 && loudness >= quietestShare * Math.max(...all.map((each) => each.loudness))).sort((a, b) => b.loudness - a.loudness).slice(0, mostSuggestedSteps).map(({ step }) => step)]),
  )
}

const queryArrangement = (pattern, sections) => {
  const total = sections.reduce((sum, { bars }) => sum + bars, 0)
  return choiceTurns.flatMap((line) =>
    choiceTurns.map((chords) => Array.from({ length: total }, (_, bar) => ({ bar, section: sectionAt(sections, bar), haps: onsetsIn(pattern, bar, { hook: line, bass: line, harmony: chords }) }))),
  )
}

const gatherEmptySections = (bars, sections) =>
  [...new Set(sections.map(({ name }) => name))].flatMap((name) => {
    const played = new Set(bars.filter(({ section }) => section === name).flatMap(({ haps }) => haps.map(roleOf)))
    const missing = Object.entries(needed).filter(([, among]) => !among.some((role) => played.has(role))).map(([part]) => part)
    return missing.length ? [`${name} (${missing.join(', ')})`] : []
  })

const isPassing = (note, others) =>
  note.length < passingBars &&
  others.some((other) => other.role === note.role && Math.abs(other.midi - note.midi) <= 2 && Math.abs(other.midi - note.midi) > 0 && other.begin >= note.begin + note.length - 0.01 && other.begin <= note.begin + note.length + passingBars)

const checkTrack = async (track, { scaleSteps, checkGroove }, pattern, recordings, suggest) => {
  const sections = track.isBoss ? bossSections : zoneSections
  const errors = []
  const far = new Map()
  const outside = new Map()
  const unknown = new Set()
  try {
    checkGroove(track, pattern)
  } catch (error) {
    const lines = error.message.split('\n')
    errors.push(...lines.slice(lines.length > 1 ? 1 : 0).map((line) => `groove ${line}`))
  }
  const variants = queryArrangement(pattern, sections)
  let busiest = { notes: 0, bar: 0, section: '' }
  const broken = new Map()
  for (const bars of variants) {
    const notes = bars.flatMap(({ haps }) => haps).map((hap) => ({ hap, role: roleOf(hap), midi: hap.value.note === undefined ? undefined : midiOf(hap.value.note), begin: hap.whole.begin.valueOf(), length: hap.duration.valueOf() }))
    for (const note of notes) {
      const sound = String(note.hap.value.s ?? 'triangle')
      const bank = recordings[sound]
      if (!bank && !synths.includes(sound)) unknown.add(sound)
      if (note.midi === undefined) continue
      if (Number.isNaN(note.midi)) errors.push(`${note.role} ${sound} has a note that is not a number in bar ${Math.floor(note.begin)}`)
      if (bank && !Array.isArray(bank)) {
        const distance = Math.min(...Object.keys(bank).map((key) => Math.abs(midiOf(key) - note.midi)))
        if (distance > farthestSemitones) far.set(`${sound} ${named(note.midi)} (${distance} away)`, Math.floor(note.begin))
      }
      const degree = (((Math.round(note.midi) - track.tonic) % 12) + 12) % 12
      if (!unpitchedRoles.includes(note.role) && !scaleSteps[track.mode].includes(degree) && !isPassing(note, notes)) outside.set(`${note.role} ${sound} ${named(note.midi)}`, Math.floor(note.begin))
    }
    for (const { bar, section, haps } of bars) {
      for (const { value } of haps) {
        for (const [control, amount] of Object.entries(value)) {
          const isBroken = typeof amount === 'number' ? !Number.isFinite(amount) : typeof amount?.queryArc === 'function'
          if (isBroken) broken.set(`${control} of ${value.s} is not a number`, bar)
        }
      }
      const count = haps.filter((hap) => !quietMoods.includes(hap.value.needs)).length
      if (count > busiest.notes) busiest = { notes: count, bar, section }
    }
  }
  const inBars = (found) => [...found].map(([what, bar]) => `${what} bar ${bar}`)
  errors.push(...inBars(broken))
  return {
    name: track.id.split('/')[1],
    errors: [...new Set(errors), ...[...unknown].map((sound) => `unknown sound ${sound}`)],
    empty: gatherEmptySections(variants[0], sections),
    far: inBars(far),
    outside: inBars(outside),
    busiest,
    suggestion: suggest ? suggestedGroove(pattern, sections) : null,
  }
}

export const checkGenre = async (folder, suggest) => {
  const game = await gameScores(folder)
  const response = await fetch('/samples/strudel.json')
  const recordings = await response.json()
  const compile = await createCompiler()
  const results = []
  for (const track of game.tracks) {
    try {
      results.push(await checkTrack(track, game, await compile(await game.loadScore(track)), recordings, suggest))
    } catch (error) {
      results.push({ name: track.id.split('/')[1], errors: [`${error.message}`], empty: [], far: [], outside: [], busiest: null, suggestion: null })
    }
  }
  return results
}
