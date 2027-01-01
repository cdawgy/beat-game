export type CoilsState = {
  kind: 'coils'
  anchorBar: number
  travelled: number
  extraTravel: Record<number, number>
  heldScale: number
  barsHeld: number[]
}

export const coilsOf = ({ twist }: { twist: { kind: string } | null }) => (twist?.kind === 'coils' ? (twist as CoilsState) : null)
