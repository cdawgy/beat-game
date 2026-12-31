import type { HeroId } from '../../world/heroes'
import type { HeroBody } from './bodies/heroBody'
import { createCorrinBody } from './bodies/corrin'
import { createBrunnaBody } from './bodies/brunna'
import { createAurelBody } from './bodies/aurel'
import { createIxaBody } from './bodies/ixa'
import { createOrinBody } from './bodies/orin'
import { createTwainBody } from './bodies/twain'
import { createPimBody } from './bodies/pim'
import { createOsricBody } from './bodies/osric'
import { createRemyBody } from './bodies/remy'
import { createTansyBody } from './bodies/tansy'
import { createOdaBody } from './bodies/oda'
import { createNeveBody } from './bodies/neve'
import { createVesperBody } from './bodies/vesper'
import { createWandererBody } from './bodies/wanderer'
import { createYsoldeBody } from './bodies/ysolde'

export const bodyBuilders: Record<HeroId, () => HeroBody> = {
  wanderer: createWandererBody,
  vesper: createVesperBody,
  ysolde: createYsoldeBody,
  corrin: createCorrinBody,
  orin: createOrinBody,
  twain: createTwainBody,
  pim: createPimBody,
  brunna: createBrunnaBody,
  aurel: createAurelBody,
  tansy: createTansyBody,
  osric: createOsricBody,
  remy: createRemyBody,
  oda: createOdaBody,
  ixa: createIxaBody,
  neve: createNeveBody,
}

export const highestRank = 4
