import { Group } from 'three'
import { createBeams } from './beams'
import { landmarkSpots, placeBySight, plainsLevel, type Spot } from './composition'
import { createCountryside } from './countryside'
import { createDragonFlight } from './dragonFlight'
import { createGlowingWood } from './glowingWood'
import { createValleyHaze, createVeilBank } from './haze'
import { createHeroPortrait, type Moment } from './heroPortrait'
import { createHill } from './hill'
import { createMerchant } from './merchant'
import { createMotes } from './motes'
import { createPeak } from './peak'
import { createPlains } from './plains'
import { createRidges } from './ridges'
import { createRiver } from './river'
import { createRuinedCrypt } from './ruinedCrypt'
import { createSky } from './sky'
import { plainsHeight } from './terrainShape'
import { createVolcano } from './volcano'
import { heroStandFor, merchantOffset, merchantSize, woodStandFor } from './views'

const stand = (object: Group, spot: Spot, aspect: number, scale: number, level?: number) => {
  const { x, z } = placeBySight(spot, aspect)
  object.position.set(x, level ?? plainsHeight(x, z) - 0.5, z)
  object.scale.setScalar(scale)
}

export const createScenery = (isStill: () => boolean) => {
  const veils = createVeilBank()
  const sky = createSky()
  const river = createRiver()
  const beams = createBeams()
  const volcano = createVolcano()
  const dragon = createDragonFlight(isStill)
  volcano.group.add(dragon.group)
  const peak = createPeak(veils)
  const wood = createGlowingWood()
  const crypt = createRuinedCrypt()
  const hill = createHill()
  const hero = createHeroPortrait()
  const merchant = createMerchant()
  const embers = createMotes({ count: 260, hexes: ['#ff9a30', '#ffc250', '#ff5a3a'], from: [-16, -5, -22], to: [22, 14, 4], size: 0.11, rise: 0.5, wander: 1.4, seed: 11 })
  const fireflies = createMotes({ count: 90, hexes: ['#c8ff70', '#80ffe0', '#ffe070'], from: [-6, -0.2, -4], to: [6, 3.2, 3], size: 0.09, rise: 0.08, wander: 0.8, seed: 29 })
  const lanterns = createMotes({ count: 420, hexes: ['#ffb040', '#ff50c0', '#50e8ff', '#ffd880'], from: [-150, -13.5, -230], to: [150, -8, -40], size: 0.7, rise: 0.12, wander: 2, seed: 47 })
  const group = new Group().add(
    sky.mesh,
    createRidges(),
    createPlains(),
    river.mesh,
    createCountryside(),
    createValleyHaze(veils),
    peak,
    volcano.group,
    wood.group,
    crypt,
    beams.mesh,
    hill.group,
    hero.group,
    merchant.group,
    embers.points,
    fireflies.points,
    lanterns.points,
  )
  const swarms = [embers, fireflies, lanterns]

  return {
    group,
    hero,
    moonPlace: sky.moonPlace,
    arrange(aspect: number) {
      sky.arrange(aspect)
      beams.arrange(aspect)
      const narrow = aspect < 1 ? 0.62 : 1
      stand(volcano.group, landmarkSpots.volcano, aspect, narrow, plainsLevel - 1)
      stand(peak, landmarkSpots.peak, aspect, narrow, plainsLevel - 1)
      stand(crypt, landmarkSpots.crypt, aspect, aspect < 1 ? 0.6 : 0.9)
      wood.group.position.copy(woodStandFor(aspect)).y -= 1.4
      const heroStand = heroStandFor(aspect)
      hero.group.position.copy(heroStand)
      hill.group.position.set(heroStand.x + 0.5, -0.02, heroStand.z - 0.2)
      fireflies.points.position.x = heroStand.x
      merchant.group.position.copy(heroStand).add(merchantOffset)
      merchant.group.rotation.y = -0.3
      merchant.group.scale.setScalar(merchantSize)
    },
    fit(viewHeight: number) {
      swarms.forEach((swarm) => swarm.fit(viewHeight))
    },
    update(moment: Moment, energy: number, heroFacing: number) {
      const { elapsed, barPosition, beat } = moment
      sky.update(elapsed, beat * (0.5 + energy))
      veils.update(elapsed, beat * energy)
      river.update(elapsed, beat)
      beams.update(elapsed, barPosition, beat, energy)
      volcano.update(elapsed, beat)
      dragon.update(elapsed, barPosition, beat)
      wood.update(elapsed, barPosition, beat)
      hill.update(elapsed)
      hero.update(moment, heroFacing)
      merchant.update(barPosition, beat)
      swarms.forEach((swarm) => swarm.update(elapsed, beat))
    },
  }
}
