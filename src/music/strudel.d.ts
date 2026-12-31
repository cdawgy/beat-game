declare module '@strudel/web' {
  export type SoundValue = Record<string, string | number | undefined>
  export type Fraction = { valueOf(): number }
  export type Hap = { value: SoundValue; duration: Fraction; whole?: { begin: Fraction }; withValue(change: (value: SoundValue) => object): Hap }
  export type Span = { begin: Fraction; spanCycles: Span[] }
  export type State = { span: Span; setSpan(span: Span): State; setControls(controls: object): State }
  export class Pattern {
    constructor(query: (state: State) => Hap[])
    query(state: State): Hap[]
    queryArc(begin: number, end: number): Hap[]
    late(bars: number): Pattern
  }
  export type Repl = {
    scheduler: { now(): number; cps: number; setPattern(pattern: Pattern, autostart?: boolean): Promise<void> }
    evaluate(code: string, autostart?: boolean): Promise<Pattern | undefined>
    setCps(cyclesPerSecond: number): void
    stop(): void
  }
  export type AudioController = { getOrbit(orbit: number, channels: number[]): { output: GainNode } }
  export type SampleMap = Record<string, string[] | Record<string, string>>
  export function initStrudel(options?: {
    audioContext?: BaseAudioContext
    editPattern?: (pattern: Pattern) => Pattern
    onEvalError?: (error: Error) => void
    onSchedule?: (hap: Hap, time: number, cyclesPerSecond: number) => unknown
  }): Promise<Repl>
  export function initAudio(options?: { maxPolyphony?: number }): Promise<void>
  export function superdough(sound: SoundValue, time: number, seconds: number, cyclesPerSecond?: number, cycle?: number): Promise<void>
  export function samples(map: SampleMap, baseAddress: string): Promise<void>
  export function loadBuffer(address: string, audio: BaseAudioContext): Promise<AudioBuffer>
  export function setLogger(log: (message: string, kind?: string) => void): void
  export function createParam(name: string): unknown
  export function getSuperdoughAudioController(): AudioController
}
