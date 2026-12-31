import { degToRad, lerp } from './vectors'

export type WingShape = [elevation: number, sweep: number][]

const shape = (...degrees: [number, number][]): WingShape => degrees.map(([elevation, sweep]) => [degToRad(elevation), degToRad(sweep)])

export const glide = shape([24, -14], [4, 6], [-3, 30], [-6, 66], [-6, 98])

const shapes = {
  tucked: shape([34, 38], [8, 58], [-4, 82], [-6, 91], [-8, 98]),
  flared: shape([22, -34], [14, -16], [8, 8], [-2, 42], [-8, 78]),
  folded: shape([42, 62], [-34, -62], [14, 96], [8, 101], [2, 106]),
  walking: shape([42, 50], [-70, -30], [30, 97], [20, 101], [11, 105]),
  raised: shape([66, 14], [62, -4], [66, 26], [56, 52], [42, 80]),
  braced: shape([50, 4], [38, 8], [34, 36], [22, 64], [8, 92]),
}

export type WingShapeName = keyof typeof shapes

const blend = (from: WingShape, to: WingShape, share: number): WingShape =>
  from.map(([elevation, sweep], index) => [lerp(elevation, to[index][0], share), lerp(sweep, to[index][1], share)])

const downShare = 0.58

const heightInStroke = (phase: number) => {
  const place = ((phase % 1) + 1) % 1
  return place < downShare ? Math.cos((Math.PI * place) / downShare) : -Math.cos((Math.PI * (place - downShare)) / (1 - downShare))
}

const effortInStroke = (phase: number) => {
  const place = ((phase % 1) + 1) % 1
  return place < downShare ? { push: Math.sin((Math.PI * place) / downShare), fold: 0 } : { push: 0, fold: Math.sin((Math.PI * (place - downShare)) / (1 - downShare)) }
}

export const pushMoment = downShare * 0.5

export const bodyHeave = (phase: number) => -Math.cos((phase - 0.12) * Math.PI * 2)

export const strokePush = (phase: number) => effortInStroke(phase).push

export type Beating = { phase: number; reach: number; figureEight: number }

const beating = ({ phase, reach, figureEight }: Beating): WingShape => {
  const { push, fold } = effortInStroke(phase - 0.03)
  const handFold = effortInStroke(phase - 0.08).fold
  const swing = figureEight * (fold - push) * 0.6
  const lifts = [heightInStroke(phase), heightInStroke(phase - 0.06) * 1.08, heightInStroke(phase - 0.13) * 1.18, heightInStroke(phase - 0.15) * 1.08, heightInStroke(phase - 0.17) * 0.9]
  const folds = [0.42 * fold, -0.5 * fold, 0.85 * handFold, 0.55 * handFold, 0.2 * handFold]
  const droops = [0.12 * fold, -0.3 * fold, -0.45 * handFold, -0.35 * handFold, -0.2 * handFold]
  return glide.map(([elevation, sweep], index) => [elevation + reach * (lifts[index] + droops[index]), sweep + reach * folds[index] * 1.15 + swing])
}

export type WingMix = Partial<Record<WingShapeName, number>>

export const wingShape = (stroke: Beating, mix: WingMix) =>
  (Object.entries(mix) as [WingShapeName, number][]).reduce((current, [name, share]) => (share > 0 ? blend(current, shapes[name], share) : current), beating(stroke))
