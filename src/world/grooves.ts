import type { Realm } from './realms/realm'
import { stepsPerBar } from './rhythm'

export type Groove = { kick: number[]; snare: number[]; hats: number[]; bass: number[]; hook: number[] }

export const grooveOf = ({ set }: Realm, zone: number, isBossFight: boolean): Groove => (isBossFight ? set.boss : set.travel[zone]).groove

const everyStep = Array.from({ length: stepsPerBar }, (_, step) => step)
const fallbackOrder = [...everyStep.filter((step) => step % 2 === 0), ...everyStep.filter((step) => step % 2)]

export const completeBar = (steps: number[]) => [...steps, ...fallbackOrder.filter((step) => !steps.includes(step))]

export const startingFrom = (part: keyof Groove, first: number) => (groove: Groove) => [...groove[part].slice(first), ...groove[part].slice(0, first)]
