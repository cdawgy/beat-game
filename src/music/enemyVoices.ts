import { piecesOf } from '../pieces'
import type { EnemyVoiceName, EnemyVoices } from './genres/enemyVoice'
import { genreIds } from './genres/genreList'
import type { Sound } from './soundStage'
import { combatNoteIn, type Track } from './trackList'

const voicesOfGenre = piecesOf(genreIds, import.meta.glob<EnemyVoices>('./genres/*/voices.ts', { eager: true, import: 'voices' }))

const voiceOf = (voices: EnemyVoices, name: EnemyVoiceName) => {
  if (name === 'drifterCall') return voices.drifterCall ?? voices.shooterCall
  if (name === 'drifterAnswer') return voices.drifterAnswer ?? voices.shooterAnswer
  return voices[name]
}

export const enemySoundsOf = (track: Track, voice: EnemyVoiceName, step: number): Sound[] => voiceOf(voicesOfGenre[track.setId], voice)(step, combatNoteIn(track))
