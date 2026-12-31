import type { Point } from '../maths'
import type { Battle, Strike } from '../state'

export type Crater = Point & { barsLeft: number }
export type Throne = { position: Point; hitsLeft: number }

export type FallingStarsState = {
  kind: 'fallingStars'
  barsBegun: number
  stars: Strike[]
  craters: Crater[]
  thrones: Throne[]
  nearbyShellHits: number | null
  hasStruckByWall: boolean
}

export const starRadius = 4.5
export const craterBars = 4
export const hitsToBreakShell = 3

export const fallingStarsOf = ({ twist }: Pick<Battle, 'twist'>) => (twist?.kind === 'fallingStars' ? twist : null)
