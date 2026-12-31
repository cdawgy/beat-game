export type Atmosphere = {
  background: string
  fogNear: number
  fogFar: number
  skyColour: string
  groundColour: string
  skyBrightness: number
  sunColour: string
  sunBrightness: number
}

export const atmosphere = (
  background: string, fogNear: number, fogFar: number,
  skyColour: string, groundColour: string, skyBrightness: number,
  sunColour: string, sunBrightness: number,
): Atmosphere => ({ background, fogNear, fogFar, skyColour, groundColour, skyBrightness, sunColour, sunBrightness })
