import type { Prop } from './parts'

export type Surface = 'grass' | 'snow' | 'tomb' | 'moss' | 'basalt'
export type Footing = 'open' | 'shore' | 'wall' | 'crag'
export type Scatter = { create: () => Prop; on: Footing; chance: number; size: [number, number]; isAligned?: boolean }
export type Motes = { hex: string; size: number; rise: number; drift: number; ceiling: number; count: number }
export type Backdrop = { kind: 'earth' | 'clouds' | 'lava'; level: number; deep: string; bright: string }
export type Water = { style: 'clear' | 'ice' | 'glowing' | 'lava'; deep: string; deepGlint: string; shallow: string; foam: string; splash: string }

export type Theme = {
  surface: Surface
  tiles: { path: string; patch: string; accent: string; hill: string; rock: string; crest: string; shore: string; bed: string; arena: string; arenaPatch: string }
  water: Water
  large: (() => Prop)[]
  small: (() => Prop)[]
  scenery: Scatter[]
  backdrop: Backdrop
  motes: Motes
  stone: { body: string; trim: string }
  clearAtCrackedWall?: number
  sinksAroundCell?: number
}

export const scatter = (create: () => Prop, on: Footing, chance: number, size: [number, number]): Scatter => ({ create, on, chance, size })
