import { Color } from 'three'

export const colourOfGreen = (palette: [Color, Color, Color]) => ({
  cover: palette[1].clone().multiplyScalar(0.62),
  bloom: palette[1].clone().multiplyScalar(0.9),
  blade: palette[1].clone().lerp(palette[2], 0.45),
  flower: palette[2].clone().lerp(new Color('#ffffff'), 0.35),
  pad: palette[1].clone().lerp(palette[2], 0.2),
})

export type GreenColours = ReturnType<typeof colourOfGreen>
