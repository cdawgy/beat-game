import type { Point } from '../maths'

export type CoilsState = {
  kind: 'coils'
  anchorBar: number
  travelled: number
  extraTravel: Record<number, number>
  heldScale: number
  barsHeld: number[]
  lastPlace: Point | null
  barsCarried: number
  wallOpenUntilBar: number
}

export const coilsOf = ({ twist }: { twist: { kind: string } | null }) => (twist?.kind === 'coils' ? (twist as CoilsState) : null)
