export type Spot = { bearing: number; distance: number }

export const eyeHeight = 3.1
export const cameraDepth = 10
export const plainsLevel = -14

const widestAspect = 2.1

export const isUpright = (aspect: number) => aspect < 1

export const fieldOfViewFor = (aspect: number) => (isUpright(aspect) ? 58 : 40)

const halfWidthShare = (aspect: number) => Math.tan((fieldOfViewFor(aspect) * Math.PI) / 360) * Math.min(aspect, widestAspect)

export const placeBySight = ({ bearing, distance }: Spot, aspect: number) => ({
  x: bearing * distance * halfWidthShare(aspect),
  z: cameraDepth - distance,
})

export const landmarkSpots = {
  volcano: { bearing: 0.2, distance: 262 },
  peak: { bearing: -0.2, distance: 232 },
  wood: { bearing: -0.1, distance: 112 },
  crypt: { bearing: 0.73, distance: 108 },
  moon: { bearing: 0.06, distance: 320 },
} satisfies Record<string, Spot>

export const heroSpotFor = (aspect: number): Spot => (isUpright(aspect) ? { bearing: 0.28, distance: 13 } : { bearing: 0.44, distance: 11.2 })
