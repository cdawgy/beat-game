import { onChange } from '../interface/onChange'

const beatsPerBar = 4
const fadePerBeat = 5
const brightnessSteps = 20

const setBrightness = onChange((brightness: number) => document.body.style.setProperty('--beat', String(brightness)))

export const brightenOnTheBeat = (barPosition: number) => {
  const sinceBeat = (barPosition * beatsPerBar) % 1
  setBrightness(Math.round(Math.exp(-sinceBeat * fadePerBeat) * brightnessSteps) / brightnessSteps)
}
