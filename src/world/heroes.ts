import { weapons, type ItemId, type Loadout } from './arsenal'
import type { Hero } from './heroes/hero'
import { aurel } from './heroes/aurel'
import { orin } from './heroes/orin'
import { twain } from './heroes/twain'
import { pim } from './heroes/pim'
import { osric } from './heroes/osric'
import { remy } from './heroes/remy'
import { ixa } from './heroes/ixa'
import { tansy } from './heroes/tansy'
import { oda } from './heroes/oda'
import { neve } from './heroes/neve'
import { vesper } from './heroes/vesper'
import { wanderer } from './heroes/wanderer'
import { ysolde } from './heroes/ysolde'
import { corrin } from './heroes/corrin'
import { brunna } from './heroes/brunna'

export const heroes = { wanderer, vesper, orin, tansy, osric, remy, oda, ixa, neve, corrin, ysolde, twain, pim, brunna, aurel }
export type { Hero } from './heroes/hero'
export type HeroId = keyof typeof heroes
export const everyHero: Hero[] = Object.values(heroes)
export const firstHero: Hero = wanderer
export const mostHealth = Math.max(...everyHero.map(({ health }) => health))
export const quickestPace = Math.max(...everyHero.map(({ pace }) => pace))

export const heroOf = ({ hero }: { hero: HeroId }): Hero => heroes[hero]
export const startingLoadoutOf = ({ startsWith }: Hero): Loadout => ({ [startsWith]: 1 })
export const alwaysOpenTo = ({ startsWith }: Hero): ItemId[] => [startsWith, weapons[startsWith].pair]
