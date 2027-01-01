import { unlinkSync } from 'node:fs'
import { resolve, join } from 'node:path'
const here = import.meta.dirname
const modules = resolve(here, '../../../node_modules')
const { viteImportGlobPlugin } = await import(modules + '/rolldown/dist/experimental-index.mjs')
const { rolldown } = await import(modules + '/rolldown/dist/index.mjs')
const [, , root, script, ...options] = process.argv
const bundle = resolve(here, `bundle-${process.pid}.mjs`)
globalThis.localStorage = { getItem: () => null, setItem() {} }
const source = { name: 'source', resolveId: (id) => (id.startsWith('SRC/') ? `${resolve(root)}/src/${id.slice(4)}.ts` : null) }
const build = await rolldown({ input: resolve(here, script), cwd: resolve(root), platform: 'node', logLevel: 'silent', plugins: [viteImportGlobPlugin({ root: resolve(root) }), source] })
await build.write({ file: bundle, format: 'esm', codeSplitting: false })
try { const { main } = await import(bundle); await main(options) } finally { unlinkSync(bundle) }
