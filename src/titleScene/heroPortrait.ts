import { Group, PointLight, Vector3 } from 'three'
import { createFigure, type Figure } from '../scene/hero/createFigure'
import { outfits } from '../scene/hero/bodies/wandererOutfits'
import type { Loadout, WeaponId } from '../world/arsenal'
import { firstHero, startingLoadoutOf, type HeroId } from '../world/heroes'
import { createWindCloak } from './windCloak'

export type Moment = { barPosition: number; beat: number; elapsed: number; seconds: number }
export type Costume = { hero: HeroId; loadout: Loadout; evolved: WeaponId[] }

const wandererCloth = { cloak: '#5f8a6c', trim: '#3d5c48' }
const lampPlace = new Vector3(1.4, 3.4, 2.4)
const usualCostume: Costume = { hero: firstHero.id, loadout: startingLoadoutOf(firstHero), evolved: [] }

export const createHeroPortrait = () => {
  const turner = new Group()
  const lamp = new PointLight('#ffe2b0', 2, 11)
  lamp.position.copy(lampPlace)
  const group = new Group().add(turner, lamp)
  const cloak = createWindCloak()
  let figure: Figure | undefined

  const become = (hero: HeroId) => {
    if (figure?.hero === hero) return figure
    cloak.mesh.removeFromParent()
    if (figure) turner.remove(figure.group)
    figure?.dispose()
    figure = createFigure(hero)
    turner.add(figure.group)
    const { stiffCloak } = figure.body
    if (!stiffCloak) return figure
    stiffCloak.visible = false
    cloak.mesh.position.copy(stiffCloak.position)
    stiffCloak.parent?.add(cloak.mesh)
    return figure
  }

  const dress = ({ hero, loadout, evolved }: Costume) => {
    const dressed = become(hero)
    dressed.wearGear({ loadout, evolved }, true)
    const rank = dressed.rank()
    lamp.color.set(dressed.body.lampAt(rank))
    cloak.wear(loadout.wanderersCloak ? { ...outfits[rank], ...wandererCloth } : outfits[rank], rank)
  }
  dress(usualCostume)

  return {
    group,
    dress,
    update({ barPosition, beat, elapsed, seconds }: Moment, facing: number) {
      const gust = 0.5 + Math.sin(elapsed * 0.9) * 0.3 + Math.sin(elapsed * 2.3) * 0.2
      turner.rotation.y = facing
      figure?.strikeOut({ shockwaves: [], arrows: [] }, barPosition, seconds)
      figure?.move({ effort: 0, stride: 0, turning: 0, nod: Math.exp(-((barPosition * 4) % 1) * 5), elapsed, seconds, gust }, facing)
      lamp.intensity = 2 + beat
      cloak.wave(elapsed, gust)
    },
  }
}
