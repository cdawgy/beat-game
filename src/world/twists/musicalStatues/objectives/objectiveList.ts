import { currentRealm } from '../../../progress'
import type { Battle } from '../../../state'
import { rulesOfRealm } from '../realmRules'
import { crowns } from './crowns'
import { danceFloor } from './danceFloor'
import { impostor } from './impostor'
import { lastSong } from './lastSong'
import type { Objective, ObjectiveKind } from './objective'
import { waiters } from './waiters'

const objectives: Record<ObjectiveKind, Objective> = { crowns, danceFloor, impostor, waiters, lastSong }

export const objectiveOf = (battle: Battle) => objectives[rulesOfRealm(currentRealm(battle)).objective]
