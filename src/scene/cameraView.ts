export const cameraHeight = 27
export const cameraBack = 18
const landscapeAngle = 48
const portraitAngle = 62
const portraitDistance = 1.28

const isPortrait = () => innerWidth < innerHeight

export const viewAngle = () => (isPortrait() ? portraitAngle : landscapeAngle)
export const viewDistance = () => (isPortrait() ? portraitDistance : 1)
