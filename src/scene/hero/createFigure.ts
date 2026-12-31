import { Color, type Object3D } from 'three'
import { ownedItems, type ItemId, type WeaponId } from '../../world/arsenal'
import type { HeroId } from '../../world/heroes'
import type { Battle } from '../../world/state'
import { animateModel, disposeModel } from '../items/model'
import { ascend } from './ascension'
import { createAttackPoses } from './attacks'
import { bodyBuilders, highestRank } from './bodies'
import type { Motion } from './bodies/heroBody'
import { wear, type Piece } from './equipment'
import { createFinish, dress, finishFor, popScale, popper, radiantShade, type Finish } from './gear'

type Belonging = { signature: string; finish: Finish; holders: Object3D[]; age: number }
type Gear = Pick<Battle, 'loadout' | 'evolved'>
type Attacks = Pick<Battle, 'shockwaves' | 'arrows'>
export type Mood = { hurt: number; heal: number }

const figureScale = 1.15
const wingSpread = 1.4
const wingTilt = 0.5
const hurtColour = new Color('#ff2a20')
const healColour = new Color('#38ff6a')
export const calm: Mood = { hurt: 0, heal: 0 }

export const createFigure = (hero: HeroId) => {
  const body = bodyBuilders[hero]()
  const { anatomy } = body
  const belongings = new Map<string, Belonging>()
  const poseAttacks = createAttackPoses()
  let rank = -1
  let sinceNewGear = 1
  anatomy.figure.scale.setScalar(figureScale)

  const remove = (key: string) => {
    const belonging = belongings.get(key)
    if (!belonging) return
    belonging.holders.forEach((holder) => {
      holder.removeFromParent()
      disposeModel(holder)
    })
    belonging.finish.solid.dispose()
    belonging.finish.radiant.dispose()
    belongings.delete(key)
  }

  const equip = (key: string, signature: string, build: () => Piece[], finish: () => Finish, isQuiet: boolean) => {
    if (belongings.get(key)?.signature === signature) return
    remove(key)
    const material = finish()
    const holders = build().map(({ object, parent }) => {
      const holder = popper([dress(object, material)])
      parent.add(holder)
      return holder
    })
    belongings.set(key, { signature, finish: material, holders, age: isQuiet ? 1 : 0 })
    if (!isQuiet) sinceNewGear = 0
  }

  const paint = ({ solid, radiant, restingEmissive }: Finish, { hurt, heal }: Mood) => {
    solid.emissive.copy(restingEmissive).lerp(hurtColour, hurt * 0.75).lerp(healColour, heal * 0.45)
    radiant.color.setScalar(radiantShade).lerp(hurtColour, hurt * 0.7).lerp(healColour, heal * 0.4)
  }

  const animateBelongings = ({ elapsed, seconds, nod }: Motion, facing: number) => {
    belongings.forEach((belonging) => {
      belonging.age += seconds
      const scale = popScale(belonging.age)
      belonging.holders.forEach((holder) => {
        const piece = holder.children[0]
        animateModel(piece, elapsed)
        piece.traverse((child) => {
          if (child.userData.isRaven) child.position.y = 2.08 + nod * 0.22
          if (child.userData.isHeart) child.children.forEach((core) => core.scale.set(1, 1, 1 + nod * 0.08))
          if (child.userData.isWings) {
            child.scale.x = wingSpread + Math.sin(elapsed * 2.6) * 0.09 + nod * 0.05
            child.rotation.x = -Math.cos(facing) * wingTilt
          }
          if (child.userData.isMantle) child.scale.y = 1 + Math.sin(elapsed * 13) * 0.08 + nod * 0.14
          if (child.userData.isStorm) child.scale.setScalar(1 + nod * 0.1)
        })
        holder.position.y = scale === 1 ? 0 : (1 - scale) * 1.2
        holder.scale.setScalar(Math.max(0.01, scale))
      })
    })
  }

  return {
    hero,
    body,
    group: anatomy.figure,
    rank: () => rank,
    secondsSinceNewGear: () => sinceNewGear,
    wearGear({ loadout, evolved }: Gear, isQuiet: boolean) {
      const items = ownedItems(loadout)
      const wanted = new Set<string>([...items, ...evolved.map((id) => `ascended:${id}`)])
      belongings.forEach((_, key) => {
        if (!wanted.has(key)) remove(key)
      })
      items.forEach((id: ItemId) => {
        const isEvolved = (evolved as ItemId[]).includes(id)
        equip(id, `${loadout[id]}:${isEvolved}`, () => wear(id, anatomy, loadout, isEvolved), () => finishFor(id, loadout), isQuiet)
      })
      evolved.forEach((id: WeaponId) => equip(`ascended:${id}`, 'ascended', () => ascend(id, anatomy), () => createFinish('#241a06'), isQuiet))
      const nextRank = Math.min(highestRank, evolved.length)
      if (nextRank === rank) return
      rank = nextRank
      body.dress(rank)
    },
    move(motion: Motion, facing: number, mood: Mood = calm) {
      sinceNewGear += motion.seconds
      body.move(motion)
      anatomy.aura.rotation.y = -facing
      body.finishes.forEach((finish) => paint(finish, mood))
      belongings.forEach(({ finish }) => paint(finish, mood))
      animateBelongings(motion, facing)
    },
    strikeOut: (attacks: Attacks, barPosition: number, seconds: number) => poseAttacks(anatomy, attacks, barPosition, seconds),
    dispose() {
      ;[...belongings.keys()].forEach(remove)
      disposeModel(anatomy.figure)
      body.finishes.forEach(({ solid, radiant }) => {
        solid.dispose()
        radiant.dispose()
      })
    },
  }
}

export type Figure = ReturnType<typeof createFigure>
