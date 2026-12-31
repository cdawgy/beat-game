import { parseArgs } from 'node:util'
import { origin, summarised, withBrowser } from './harness.mjs'

const { values, positionals } = parseArgs({ allowPositionals: true, options: { suggest: { type: 'boolean', default: false } } })
if (!positionals.length) {
  console.log('Use: node sketches/checks/music.mjs <genreFolder> ["<more>"] [--suggest]')
  process.exit(1)
}

const mostExamples = 3
const listed = (label, items) => (items.length ? [`  ${label}: ${items.slice(0, mostExamples).join('; ')}${items.length > mostExamples ? `; and ${items.length - mostExamples} more` : ''}`] : [])

const describeTrack = ({ name, errors, empty, far, outside, busiest, suggestion }) => [
  `${errors.length ? 'FAIL' : 'ok'} ${name}${busiest ? `: busiest bar ${busiest.notes} notes (bar ${busiest.bar}, ${busiest.section}), ${far.length} far, ${outside.length} out of key` : ''}`,
  ...summarised(errors, 5),
  ...(empty.length ? [`  silent: ${empty.join(', ')}`] : []),
  ...listed('far from a recording', far),
  ...listed('out of key', outside),
  ...(suggestion ? [`  groove: { ${Object.entries(suggestion).map(([part, steps]) => `${part}: [${steps.join(', ')}]`).join(', ')} },`] : []),
]

await withBrowser(positionals.length * 300000, async ({ openPage, serverProblems }) => {
  let failed = 0
  for (const folder of positionals) {
    const page = await openPage()
    console.log(`${folder}:`)
    try {
      await page.goTo(`${origin}/sketches/checks/blank.html`)
      const tracks = await page.evaluate(`import('/sketches/checks/inPage.js').then(({ checkGenre }) => checkGenre(${JSON.stringify(folder)}, ${values.suggest}))`)
      const problems = [...page.problems, ...serverProblems.splice(0)]
      tracks.flatMap(describeTrack).concat(summarised(problems, 5)).forEach((line) => console.log(line))
      failed += tracks.filter(({ errors }) => errors.length).length + problems.length
    } catch (error) {
      summarised([error.message, ...page.problems, ...serverProblems.splice(0)], 6).forEach((line) => console.log(line))
      failed++
    }
    await page.close()
  }
  console.log(failed ? 'errors found' : 'no errors')
  process.exitCode = failed ? 1 : 0
})
