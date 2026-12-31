import type { MusicState } from './layers'
import type { Mix } from './mix'

export type Control = { id: string; group: string; label: string; minimum: number; maximum: number; step: number; value: number }
export type Groove = { tempo: number; swing: number }

const control = (group: string, id: string, label: string, minimum: number, maximum: number, value: number, step = 0.01): Control => ({ id, group, label, minimum, maximum, step, value })

export const describeControls = (mix: Mix, groove: Groove, state: MusicState): Control[] => [
  control('Groove', 'groove.tempo', 'Tempo (bpm)', 80, 200, groove.tempo, 1),
  control('Groove', 'groove.swing', 'Swing', 0, 0.5, groove.swing),
  control('Levels', 'mix.volume', 'Whole track', 0, 2, mix.volume),
  control('Levels', 'mix.drums', 'Drums', 0, 2, mix.drums),
  control('Levels', 'mix.tops', 'Hats and percussion', 0, 2, mix.tops),
  control('Levels', 'mix.enemies', 'Enemy attacks', 0, 2, mix.enemies),
  control('Levels', 'mix.sub', 'Sub bass', 0, 2, mix.sub),
  control('Levels', 'mix.bass', 'Bass', 0, 2, mix.bass),
  control('Levels', 'mix.hook', 'Hook', 0, 2, mix.hook),
  control('Levels', 'mix.pads', 'Chords', 0, 2, mix.pads),
  control('Levels', 'mix.effects', 'Risers and impacts', 0, 2, mix.effects),
  control('Play-style layers', 'mix.furyParts', 'Busy drums when killing fast', 0, 2, mix.furyParts),
  control('Play-style layers', 'mix.movingParts', 'Running hats when moving', 0, 2, mix.movingParts),
  control('Play-style layers', 'mix.flowParts', 'Second melody when unhurt', 0, 2, mix.flowParts),
  control('Bass sound', 'mix.bassFilter', 'Filter', 0.25, 4, mix.bassFilter),
  control('Bass sound', 'mix.bassMovement', 'Movement rate', 0.25, 4, mix.bassMovement),
  control('Bass sound', 'mix.distortion', 'Distortion', 0, 3, mix.distortion),
  control('Space and tone', 'mix.brightness', 'Brightness', 0.05, 1, mix.brightness),
  control('Space and tone', 'mix.reverb', 'Reverb', 0, 3, mix.reverb),
  control('Space and tone', 'mix.echo', 'Echo', 0, 3, mix.echo),
  control('Space and tone', 'mix.sidechain', 'Sidechain', 0, 1.3, mix.sidechain),
  control('Game', 'state.intensity', 'Crowd around the player', 0, 1, state.intensity),
  control('Game', 'state.aggression', 'Killing fast', 0, 1, state.aggression),
  control('Game', 'state.motion', 'Moving', 0, 1, state.motion),
  control('Game', 'state.flow', 'Time unhurt', 0, 1, state.flow),
  control('Game', 'state.danger', 'Low health', 0, 1, state.danger),
  control('Game', 'state.approach', 'Walk to the boss', 0, 1, state.approach),
  control('Game', 'state.bossHealth', 'Boss health', 0, 1, state.bossHealth),
  control('Game', 'state.weaponCount', 'Weapons carried', 0, 6, state.weaponCount, 1),
]
