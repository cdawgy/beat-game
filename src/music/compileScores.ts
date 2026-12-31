import type { Pattern, Repl } from '@strudel/web'
import { checkGroove } from './checkGroove'
import heartbeat from './heartbeat.strudel?raw'
import { loadScore } from './scores'
import { tracks, type Track } from './trackList'

export const createScoreCompiler = () => {
  let compiled: Pattern | undefined
  let failure: Error | undefined

  let lastWorking: Pattern | undefined
  let playing: Pattern | undefined
  let earlierWork: Promise<unknown> = Promise.resolve()
  const patterns: Record<string, Pattern[]> = {}

  const compile = async (strudel: Repl, score: string, track?: Track) => {
    compiled = undefined
    failure = undefined
    await strudel.evaluate(score, false)
    if (compiled) {
      lastWorking = compiled as Pattern
      if (track && import.meta.env.DEV) checkGroove(track, lastWorking)
      return lastWorking
    }
    if (!lastWorking) throw failure ?? new Error('A score produced no pattern')
    console.error('A score is broken, so the one before it plays instead', failure)
    return lastWorking
  }

  const compileSet = async (strudel: Repl, setId: string) => {
    const scores = await Promise.all(tracks[setId].map(loadScore))
    const ofSet: Pattern[] = []
    for (const [index, score] of scores.entries()) ofSet.push(await compile(strudel, score, tracks[setId][index]))
    patterns[setId] = ofSet
  }

  const inTurn = <Result>(work: () => Promise<Result>) => {
    const result = earlierWork.then(work)
    earlierWork = result.catch(() => undefined)
    return result
  }

  return {
    listeners: {
      editPattern: (pattern: Pattern) => {
        compiled = pattern
        return playing ?? pattern
      },
      onEvalError: (error: Error) => void (failure = error),
    },
    patterns,
    keepPlaying: (pattern: Pattern) => void (playing = pattern),
    compileHeartbeat: (strudel: Repl) => inTurn(() => compile(strudel, heartbeat)),
    compileSets: (strudel: Repl, setIds: string[]) =>
      inTurn(async () => {
        for (const setId of setIds) if (!patterns[setId]) await compileSet(strudel, setId)
      }),
  }
}
