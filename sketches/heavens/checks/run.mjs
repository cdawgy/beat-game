import { unlinkSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { viteImportGlobPlugin } from '../../../node_modules/rolldown/dist/experimental-index.mjs'
import { rolldown } from '../../../node_modules/rolldown/dist/index.mjs'

const here = import.meta.dirname
const root = resolve(here, '../../..')
const [, , script, ...options] = process.argv
const bundle = resolve(here, `bundle-${process.pid}.mjs`)
globalThis.localStorage = { getItem: () => null, setItem() {} }

const source = { name: 'source', resolveId: (id) => (id.startsWith('SRC/') ? `${root}/src/${id.slice(4)}.ts` : null) }
const build = await rolldown({ input: resolve(here, script), cwd: root, platform: 'node', logLevel: 'silent', plugins: [viteImportGlobPlugin({ root }), source] })
await build.write({ file: bundle, format: 'esm', codeSplitting: false })
try {
  const { main, dump } = await import(bundle)
  if (main) await main(options)
  else writeFileSync(options[0], `${dump().join('\n')}\n`)
} finally {
  unlinkSync(bundle)
}
