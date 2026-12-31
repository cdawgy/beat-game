import type { Mesh } from 'three'
import type { Anatomy } from '../anatomy'
import type { Finish } from '../gear'

export type Motion = { effort: number; stride: number; turning: number; nod: number; elapsed: number; seconds: number; gust: number }

export type HeroBody = {
  anatomy: Anatomy
  finishes: Finish[]
  stiffCloak: Mesh | null
  dress(rank: number): void
  lampAt(rank: number): string
  move(motion: Motion): void
}
