import type { Sound } from './soundStage'
import type { combatNoteIn } from './trackList'
import { fading, hall } from './voiceTools'

type NoteAt = ReturnType<typeof combatNoteIn>

export const twistVoices = {
  bell: (noteAt: NoteAt): Sound[] => [{ s: 'tubularBells', note: noteAt(0, 4), gain: 0.4, ...fading(0.7), ...hall }],
  horn: (noteAt: NoteAt): Sound[] => [
    { s: 'horns', note: noteAt(0, 3), attack: 0.14, release: 0.2, lasts: 0.45, gain: 0.45, ...hall },
    { s: 'horns', note: noteAt(4, 3), wait: 0.4, attack: 0.1, release: 0.5, lasts: 1.1, gain: 0.5, ...hall },
  ],
  spot: (noteAt: NoteAt): Sound[] => [{ s: 'vibraphone', note: noteAt(4, 5), gain: 0.22, ...fading(0.5), ...hall }],
  boo: (noteAt: NoteAt): Sound[] => [1, 0].map((degree, index) => ({ s: 'horns', note: noteAt(degree, 2), wait: index * 0.45, attack: 0.08, release: 0.4, lasts: 0.55, gain: 0.45, ...hall })),
  encore: (noteAt: NoteAt): Sound[] => [{ s: 'vibraphone', note: noteAt(0, 5), gain: 0.3, ...fading(0.8), ...hall }, { s: 'fingerCymbal', gain: 0.25, ...hall }],
  wake: (noteAt: NoteAt): Sound[] => [{ s: 'marimba', note: noteAt(0, 4), gain: 0.2, ...fading(0.3), ...hall }, { s: 'marimba', note: noteAt(4, 4), wait: 0.08, gain: 0.2, ...fading(0.3), ...hall }],
  ring: (noteAt: NoteAt): Sound[] => [{ s: 'fingerCymbal', gain: 0.35, ...hall }, { s: 'vibraphone', note: noteAt(2, 5), gain: 0.25, ...fading(0.6), ...hall }],
  sing: (noteAt: NoteAt): Sound[] => [0, 2, 4].map((degree, index) => ({ s: 'choir', note: noteAt(degree, 4), wait: index * 0.12, gain: 0.3, ...fading(1.4), ...hall })),
  silence: (noteAt: NoteAt): Sound[] => [{ s: 'tubularBells', note: noteAt(0, 3), gain: 0.4, ...fading(1.2), ...hall }],
  windRing: (noteAt: NoteAt): Sound[] => [...[0, 4].map((degree, index) => ({ s: 'tubularBells', note: noteAt(degree, 4), wait: index * 0.14, gain: 0.34, ...fading(1.4), ...hall })), { s: 'fingerCymbal', gain: 0.3, ...hall }],
  windTurns: (noteAt: NoteAt): Sound[] => [0, 2].map((degree, index) => ({ s: 'vibraphone', note: noteAt(degree, 5), wait: index * 0.1, gain: 0.24, ...fading(0.5), ...hall })),
  windBoost: (noteAt: NoteAt): Sound[] => [{ s: 'fingerCymbal', gain: 0.3, ...hall }, { s: 'vibraphone', note: noteAt(4, 5), gain: 0.24, ...fading(0.4), ...hall }],
  coldComfort: (noteAt: NoteAt): Sound[] => [{ s: 'windChimes', begin: 0.2, gain: 0.7, ...fading(0.8), ...hall }, { s: 'fingerCymbal', gain: 0.3, ...hall }, { s: 'vibraphone', note: noteAt(0, 5), gain: 0.24, ...fading(0.7), ...hall }],
  stoneBreaks: (noteAt: NoteAt): Sound[] => [{ s: 'tubularBells', note: noteAt(0, 3), gain: 0.36, ...fading(0.6), ...hall }],
} satisfies Record<string, (noteAt: NoteAt) => Sound[]>

export type TwistVoice = keyof typeof twistVoices
export const isTwistVoice = (voice: string): voice is TwistVoice => voice in twistVoices
