import { Vector2, Vector3 } from 'three'
import { cameraDepth, eyeHeight, fieldOfViewFor, heroSpotFor, isUpright, landmarkSpots, placeBySight, plainsLevel } from './composition'

export type Place = 'main' | 'guide' | 'heroes' | 'levels' | 'codex' | 'bestiary' | 'shop' | 'settings' | 'credits'

export type View = { position: Vector3; target: Vector3; fieldOfView: number; shift: Vector2; heroFacing: number; sway: number }

export const merchantOffset = new Vector3(5.3, -0.28, -2.6)
export const merchantSize = 0.78

export const heroStandFor = (aspect: number) => {
  const { x, z } = placeBySight(heroSpotFor(aspect), aspect)
  return new Vector3(x, 0, z)
}

export const woodStandFor = (aspect: number) => {
  const { x, z } = placeBySight(landmarkSpots.wood, aspect)
  return new Vector3(x, plainsLevel + 1.2, z)
}

const awayFrom = (subject: Vector3, x: number, y: number, z: number) => subject.clone().add(new Vector3(x, y, z))

const forwardPitch = (aspect: number) => (isUpright(aspect) ? 0.215 : 0.012)

const views: Record<Place, (aspect: number, moonPlace: Vector3) => View> = {
  main: (aspect) => {
    const position = new Vector3(0, eyeHeight, cameraDepth)
    return {
      position,
      target: awayFrom(position, 0, -forwardPitch(aspect) * 20, -20),
      fieldOfView: fieldOfViewFor(aspect),
      shift: new Vector2(0, 0),
      heroFacing: Math.PI + 0.95,
      sway: 1,
    }
  },
  codex: (aspect) => {
    const chest = heroStandFor(aspect).add(new Vector3(0, 2, 0))
    const upright = isUpright(aspect)
    return {
      position: awayFrom(chest, -1.4, 1.1, upright ? 12 : 8.6),
      target: chest,
      fieldOfView: upright ? 52 : 36,
      shift: upright ? new Vector2(0, 0.22) : new Vector2(0.2, 0),
      heroFacing: -0.3,
      sway: 0.35,
    }
  },
  guide: (aspect, moonPlace) => views.main(aspect, moonPlace),
  heroes: (aspect, moonPlace) => views.codex(aspect, moonPlace),
  levels: (aspect, moonPlace) => views.main(aspect, moonPlace),
  credits: (aspect, moonPlace) => views.main(aspect, moonPlace),
  bestiary: (aspect) => {
    const wood = woodStandFor(aspect)
    const upright = isUpright(aspect)
    return {
      position: awayFrom(wood, -1, 4.2, upright ? 36 : 27),
      target: awayFrom(wood, 0, 2.4, 2),
      fieldOfView: upright ? 52 : 40,
      shift: upright ? new Vector2(0, 0.14) : new Vector2(0.14, 0),
      heroFacing: Math.PI + 0.55,
      sway: 1.4,
    }
  },
  shop: (aspect) => {
    const stall = heroStandFor(aspect).add(merchantOffset).add(new Vector3(-0.4, 1.2, 0))
    const upright = isUpright(aspect)
    return {
      position: awayFrom(stall, 1.5, 1.5, upright ? 11 : 6.6),
      target: stall,
      fieldOfView: upright ? 50 : 38,
      shift: upright ? new Vector2(0, 0.2) : new Vector2(0.17, 0),
      heroFacing: Math.PI + 1.5,
      sway: 0.4,
    }
  },
  settings: (aspect, moonPlace) => {
    const upright = isUpright(aspect)
    const position = new Vector3(0, eyeHeight + 3, cameraDepth)
    return {
      position,
      target: moonPlace.clone().sub(position).normalize().multiplyScalar(40).add(position).add(new Vector3(0, upright ? 5 : -1.5, 0)),
      fieldOfView: upright ? 56 : 42,
      shift: upright ? new Vector2(0, 0.06) : new Vector2(0.17, 0.02),
      heroFacing: Math.PI + 0.55,
      sway: 1,
    }
  },
}

export const viewOf = (place: Place, aspect: number, moonPlace: Vector3) => views[place](aspect, moonPlace)
