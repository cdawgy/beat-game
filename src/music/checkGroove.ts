import type { Hap, Pattern } from '@strudel/web'
import type { Groove } from '../world/grooves'
import { stepsPerBar } from '../world/rhythm'
import { roles, type Role } from './layers'
import { bossSections, zoneSections } from './sections'
import type { Track } from './trackList'

type Part = keyof Groove

const parts: Record<Part, { role: Role; sounds: RegExp; firstIsAmongLoudest: number }> = {
  kick: { role: 'drums', sounds: /kick/i, firstIsAmongLoudest: 2 },
  snare: { role: 'drums', sounds: /snare|clap/i, firstIsAmongLoudest: 2 },
  hats: { role: 'tops', sounds: /./, firstIsAmongLoudest: 7 },
  bass: { role: 'bass', sounds: /./, firstIsAmongLoudest: 5 },
  hook: { role: 'hook', sounds: /./, firstIsAmongLoudest: 3 },
}
const fullestSections = ['drop', 'second']
const leadingSteps = 4
const mostLeadingStepsUnheard = 1
const quietestShare = 0.08
const rounding = 1e-6

const fullestBars = (isBoss: boolean) =>
  (isBoss ? bossSections : zoneSections).flatMap(({ name, bars }) => Array.from({ length: bars }, () => name)).flatMap((name, bar) => (fullestSections.includes(name) ? [bar] : []))

const loudnessOf = ({ value: { gain = 0.8, velocity = 1 } }: Hap) => Number(gain) * Number(velocity)

const loudnessOfSteps = (haps: Hap[], part: Part) => {
  const loudness = Array.from({ length: stepsPerBar }, () => 0)
  for (const hap of haps) {
    const { orbit, s, needs } = hap.value
    if (!hap.whole || String(needs).startsWith('bloom') || roles[Number(orbit) - 1] !== parts[part].role || !parts[part].sounds.test(String(s))) continue
    const step = (hap.whole.begin.valueOf() % 1) * stepsPerBar
    if (Number.isInteger(step)) loudness[step] += loudnessOf(hap)
  }
  const loudest = Math.max(...loudness) || 1
  return loudness.map((each) => each / loudest)
}

const disagreementOver = (part: Part, listed: number[], shares: number[]) => {
  const leading = listed.slice(0, leadingSteps)
  const unheard = leading.filter((step) => shares[step] < quietestShare)
  const louderThanFirst = shares.filter((share) => share > shares[leading[0]] + rounding).length
  if (louderThanFirst < parts[part].firstIsAmongLoudest && unheard.length <= mostLeadingStepsUnheard) return []
  const played = shares.map((share, step) => ({ share, step })).filter(({ share }) => share > 0).sort((first, second) => second.share - first.share)
  return [`${part}: the list begins with ${leading.join(', ')}, but the track plays, loudest first, ${played.map(({ step }) => step).join(', ') || 'nothing'}.`]
}

export const checkGroove = ({ id, setId, isBoss, groove }: Track, pattern: Pattern) => {
  const haps = fullestBars(isBoss).flatMap((bar) => pattern.queryArc(bar, bar + 1))
  const problems = (Object.keys(parts) as Part[]).flatMap((part) => disagreementOver(part, groove[part], loudnessOfSteps(haps, part)))
  if (problems.length) throw new Error(`The groove of ${id} in src/music/genres/${setId}/set.ts no longer matches its track.\n${problems.join('\n')}`)
}
