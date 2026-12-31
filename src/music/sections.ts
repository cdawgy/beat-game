export type Section = { name: string; bars: number }

const section = (name: string, bars: number): Section => ({ name, bars })
const barsIn = (sections: Section[]) => sections.reduce((total, { bars }) => total + bars, 0)

export const zoneSections = [
  section('intro', 4), section('build', 4), section('drop', 16), section('breakdown', 6), section('rise', 2), section('second', 16),
  section('switchUp', 8), section('lull', 4), section('build', 4), section('finale', 8),
]

const phaseOne = [section('drop', 16), section('breakdown', 6), section('rise', 2), section('second', 16), section('switchUp', 8), section('finale', 16)]
const phaseTwo = [section('frenzy', 16), section('gasp', 4), section('rampage', 16), section('switchUp', 8), section('frenzy', 16), section('gasp', 4)]
const flourish = section('flourish', 4)
const afterglow = section('afterglow', 16)
const walk = section('walk', 8)

export const bossSections = [...phaseOne, ...phaseTwo, flourish, afterglow, walk, section('breath', 1)]

const phaseTwoPlace = barsIn(phaseOne)
const flourishPlace = phaseTwoPlace + barsIn(phaseTwo)
const afterglowPlace = flourishPlace + flourish.bars
const walkPlace = afterglowPlace + afterglow.bars

export const places = {
  intro: { bar: 0 },
  zoneBuild: { bar: 4 },
  bossDrop: { bar: 0, loop: phaseTwoPlace },
  phaseTwo: { bar: phaseTwoPlace, loop: barsIn(phaseTwo) },
  flourish: { bar: flourishPlace },
  afterglow: { bar: afterglowPlace, loop: afterglow.bars },
  walk: { bar: walkPlace, loop: walk.bars },
  breath: { bar: walkPlace + walk.bars },
}

const energies: Record<string, number> = { intro: 0.6, build: 0.7, rise: 0.6, breakdown: 0.45, lull: 0.45, gasp: 0.5, afterglow: 0.35, walk: 0.5, breath: 0.4 }

export const sectionAt = (sections: Section[], bar: number) => {
  let remaining = Math.floor(bar) % barsIn(sections)
  return sections.find(({ bars }) => (remaining -= bars) < 0)?.name ?? ''
}
export const energyAt = (sections: Section[], bar: number) => energies[sectionAt(sections, bar)] ?? 1
