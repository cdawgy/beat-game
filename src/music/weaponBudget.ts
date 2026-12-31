import type { WeaponId } from '../world/arsenal'
import { stepsPerBar } from '../world/rhythm'

export type WeaponCue = { weapon: WeaponId; step: number; level: number; isEvolved: boolean; isLeading: boolean }
export type Presence = 'signature' | 'feature' | 'tick' | 'silent'

const barsPerFeature = 2
const mostFeaturedPerBar = 6
const mostTicksPerBar = 6
const restAfterSignature = 8

export const createWeaponBudget = () => {
  const lastHeardBar = new Map<WeaponId, number>()
  let bar = -1
  let featuredThisBar = 0
  let ticksThisBar = 0
  let tickedStep = -1
  let signedWeapon: WeaponId | undefined
  let signedStep = 0

  const turnTo = (nextBar: number) => {
    if (nextBar === bar) return
    bar = nextBar
    featuredThisBar = 0
    ticksThisBar = 0
    tickedStep = -1
    signedWeapon = undefined
  }

  const featuredWeapon = () => {
    const active = [...lastHeardBar].filter(([, heard]) => heard >= bar - barsPerFeature).map(([weapon]) => weapon).sort()
    return active[Math.floor(bar / barsPerFeature) % active.length]
  }

  return {
    presenceOf({ weapon, step, isEvolved, isLeading }: WeaponCue, atBar: number): Presence {
      turnTo(Math.floor(atBar + 1e-6))
      lastHeardBar.set(weapon, bar)
      const isFeatured = weapon === featuredWeapon()
      if (isEvolved && isLeading && !signedWeapon && (isFeatured || bar % barsPerFeature === 0)) {
        signedWeapon = weapon
        signedStep = step
        return 'signature'
      }
      if (weapon === signedWeapon && step < signedStep + restAfterSignature) return 'silent'
      if (isFeatured && featuredThisBar < mostFeaturedPerBar) {
        featuredThisBar += 1
        return 'feature'
      }
      if (step === tickedStep || ticksThisBar >= mostTicksPerBar) return 'silent'
      tickedStep = step % stepsPerBar
      ticksThisBar += 1
      return 'tick'
    },
  }
}
