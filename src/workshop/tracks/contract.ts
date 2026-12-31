import type { Realm } from '../../world/realms'

export type Track = { id: string; title: string; subgenre: string; realm: Realm; zone: number; isBoss: boolean }
export type Control = { id: string; group: string; label: string; minimum: number; maximum: number; step: number; value: number }
export type SoundButton = { id: string; group: string; label: string }
export type Workbench = {
  tracks: Track[]
  play(trackId: string, fromBar?: number): Promise<void>
  stop(): void
  barPosition(): number
  sectionName(): string
  controls: Control[]
  setControl(id: string, value: number): void
  soundButtons: SoundButton[]
  playSound(id: string): void
  analyser: AnalyserNode
}
