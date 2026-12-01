import { prerender } from 'react-dom/static'
import { StaticRouter } from 'react-router'
import { App } from './app/app'
import { PRODUCTS, productHref } from './shared/config/products'

type PrerenderPage = {
  readonly path: string
  readonly feature?: string
}

export const PRERENDER_PAGES: readonly PrerenderPage[] = [
  { path: '/' },
  ...PRODUCTS.map((product) => ({ path: productHref(product.slug) })),
  { path: '/demonstracao' },
  { path: '/solucoes', feature: 'solutions' },
  { path: '/videos', feature: 'videos' },
  { path: '/suporte', feature: 'support' },
  { path: '/empresa', feature: 'company' },
  { path: '/equipe', feature: 'team' },
  { path: '/acessar-sistemas', feature: 'access' },
  { path: '/politica-de-privacidade', feature: 'privacy' },
]

const renderOnce = async (path: string): Promise<string> => {
  const { prelude } = await prerender(
    <StaticRouter location={path}>
      <App />
    </StaticRouter>,
    { progressiveChunkSize: Number.POSITIVE_INFINITY },
  )
  return new Response(prelude).text()
}

export const renderPage = async (path: string): Promise<string> => {
  await renderOnce(path)
  return renderOnce(path)
}
