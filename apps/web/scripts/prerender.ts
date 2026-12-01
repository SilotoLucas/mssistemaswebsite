import { copyFile, readFile, rm, writeFile } from 'node:fs/promises'
import { join, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import { build } from 'vite'

type PrerenderModule = typeof import('../src/prerender')

type ManifestChunk = {
  readonly file: string
  readonly css?: readonly string[]
  readonly imports?: readonly string[]
}

type Manifest = Readonly<Record<string, ManifestChunk>>

const ROOT = resolve(import.meta.dir, '..')
const DIST = join(ROOT, 'dist')
const SSR_OUT = join(ROOT, 'node_modules', '.prerender')
const PAGE_START = '<div class="ms-page"'
const IMAGE_PRELOAD = /<link rel="preload" as="image"[^>]*>/g
const ROOT_SLOT = '<div id="root"></div>'
const MODULE_SCRIPT = /\s*<script type="module" crossorigin src="([^"]+)"><\/script>/g
const MODULE_PRELOAD = /\s*<link rel="modulepreload" crossorigin href="([^"]+)">/g

const sources = (document: string, pattern: RegExp): readonly string[] =>
  [...document.matchAll(pattern)].map((match) => match[1] ?? '')

const loadScriptsAfterPaint = (document: string): string => {
  const preloads = JSON.stringify(sources(document, MODULE_PRELOAD))
  const scripts = JSON.stringify(sources(document, MODULE_SCRIPT))
  const loader = [
    '<script>requestAnimationFrame(()=>setTimeout(()=>{',
    'const add=(tag,props)=>document.head.append(Object.assign(document.createElement(tag),props));',
    `${preloads}.forEach((href)=>add('link',{rel:'modulepreload',href,crossOrigin:''}));`,
    `${scripts}.forEach((src)=>add('script',{type:'module',src,crossOrigin:''}));`,
    '}))</script>',
  ].join('')
  return document
    .replace(MODULE_SCRIPT, '')
    .replace(MODULE_PRELOAD, '')
    .replace('</body>', `${loader}</body>`)
}

const fail = (message: string): never => {
  console.error(`prerender: ${message}`)
  process.exit(1)
}

const collectCss = (manifest: Manifest, key: string, seen: Set<string>): readonly string[] => {
  if (seen.has(key)) return []
  seen.add(key)
  const chunk = manifest[key]
  if (!chunk) return []
  const own = chunk.css ?? []
  const nested = (chunk.imports ?? []).flatMap((child) => collectCss(manifest, child, seen))
  return [...own, ...nested]
}

const pageAssets = (manifest: Manifest, template: string, feature: string | undefined): string => {
  const key = `src/features/${feature}/index.ts`
  const chunk = feature ? manifest[key] : undefined
  if (!chunk) return ''
  const styles = collectCss(manifest, key, new Set())
    .filter((file) => !template.includes(file))
    .map((file) => `<link rel="stylesheet" crossorigin href="/${file}">`)
  return [`<link rel="modulepreload" crossorigin href="/${chunk.file}">`, ...styles].join('')
}

const outputName = (path: string): string => (path === '/' ? 'index.html' : `${path.slice(1)}.html`)

await build({
  root: ROOT,
  logLevel: 'warn',
  build: { ssr: 'src/prerender.tsx', outDir: SSR_OUT, emptyOutDir: true },
})

const server: PrerenderModule = await import(pathToFileURL(join(SSR_OUT, 'prerender.js')).href)
const template = await readFile(join(DIST, 'index.html'), 'utf8')
const manifest: Manifest = JSON.parse(await readFile(join(DIST, '.vite', 'manifest.json'), 'utf8'))

if (!template.includes(ROOT_SLOT)) fail('index.html sem a div root vazia')
await copyFile(join(DIST, 'index.html'), join(DIST, 'app-shell.html'))

for (const page of server.PRERENDER_PAGES) {
  const html = await server.renderPage(page.path)
  const start = html.indexOf(PAGE_START)
  if (start < 0 || html.includes('ms-route-wait') || html.includes('<template')) {
    fail(`a página ${page.path} não terminou de renderizar`)
  }
  const head = html.slice(0, start).replace(IMAGE_PRELOAD, '')
  const assets = pageAssets(manifest, template, page.feature)
  const document = template
    .replace('</head>', `${head}${assets}</head>`)
    .replace(ROOT_SLOT, `<div id="root">${html.slice(start)}</div>`)
  await writeFile(join(DIST, outputName(page.path)), loadScriptsAfterPaint(document))
}

await rm(join(DIST, '.vite'), { recursive: true, force: true })
await rm(SSR_OUT, { recursive: true, force: true })
console.log(`prerender: ${server.PRERENDER_PAGES.length} páginas geradas`)
process.exit(0)
