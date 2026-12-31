import { createParam, initAudio, initStrudel, setLogger } from '@strudel/web'
import { playEvenWhenSilenced, wakeOnTouch } from './audioWakefulness'
import { createScoreCompiler } from './compileScores'
import { createDirector } from './director'
import type { TrackSet } from './genres/trackSet'
import type { MusicState } from './layers'
import { buildRooms, createMixer } from './mixer'
import { createMoods } from './moods'
import { createPerformer } from './performer'
import { loadSampleLibrary } from './sampleLibrary'
import { createPerformance } from './segments'

const schedulerLeadSeconds = 0.05
const limiterDelaySeconds = 0.006
const mostVoices = 150
const scoreMarks = ['needs', 'near', 'gone', 'pump', 'rises']

const reportProblemsOnly = (message: string, kind?: string) => {
  if (kind === 'error' || kind === 'warning' || kind === 'highlight') console.warn(message)
}

export const openStudio = async (state: MusicState, sets: TrackSet[]) => {
  playEvenWhenSilenced()
  const audio = new AudioContext({ latencyHint: 'interactive' })
  wakeOnTouch(audio)
  const scores = createScoreCompiler()
  scoreMarks.forEach(createParam)
  let perform: ReturnType<typeof createPerformer> | undefined
  const strudel = await initStrudel({ audioContext: audio, onSchedule: (hap, time, barsPerSecond) => perform?.(hap, time, barsPerSecond), ...scores.listeners })
  setLogger(reportProblemsOnly)
  await audio.resume()
  await Promise.all([initAudio({ maxPolyphony: mostVoices }), loadSampleLibrary(audio)])
  const learnSets = (wanted: TrackSet[]) => scores.compileSets(strudel, wanted.map(({ id }) => id))
  const heartbeat = await scores.compileHeartbeat(strudel)
  await learnSets(sets)
  const mixer = createMixer(audio)
  await buildRooms(audio)

  const barsPerSecond = () => strudel.scheduler.cps
  const positionAfter = (delay: number) => Math.max(0, strudel.scheduler.now() - delay * barsPerSecond())
  const barPosition = () => positionAfter(schedulerLeadSeconds)
  const heardPosition = () => positionAfter(schedulerLeadSeconds + limiterDelaySeconds)
  const performance = createPerformance(heartbeat)
  scores.keepPlaying(performance.pattern)
  const director = createDirector(state, mixer, performance, scores.patterns, { audio, barPosition, barsPerSecond })
  perform = createPerformer(state, mixer, createMoods(state))
  return { audio, strudel, mixer, performance, director, barsPerSecond, barPosition, heardPosition, learnSets }
}
