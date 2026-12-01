import { lazy, type ReactNode, Suspense } from 'react'
import { Navigate, Route, Routes, useParams } from 'react-router'
import { DemoRequestPage } from '../features/demo-request'
import { HomePage } from '../features/home'
import { ProductPage } from '../features/products'
import { SiteFooter, SiteHeader } from '../features/site-shell'
import { PRODUCTS, productHref } from '../shared/config/products'
import { isPagePublished } from '../shared/config/site-config'
import { WhatsappFab } from '../shared/ui/whatsapp-fab'
import { NotFoundPage } from './not-found-page'
import { ScrollManager } from './scroll-manager'

const AccessPage = lazy(() =>
  import('../features/access').then((module) => ({ default: module.AccessPage })),
)
const ClientsPage = lazy(() =>
  import('../features/clients').then((module) => ({ default: module.ClientsPage })),
)
const CompanyPage = lazy(() =>
  import('../features/company').then((module) => ({ default: module.CompanyPage })),
)
const ContactPage = lazy(() =>
  import('../features/contact').then((module) => ({ default: module.ContactPage })),
)
const PrivacyPage = lazy(() =>
  import('../features/privacy').then((module) => ({ default: module.PrivacyPage })),
)
const SolutionsPage = lazy(() =>
  import('../features/solutions').then((module) => ({ default: module.SolutionsPage })),
)
const SupportPage = lazy(() =>
  import('../features/support').then((module) => ({ default: module.SupportPage })),
)
const TeamPage = lazy(() =>
  import('../features/team').then((module) => ({ default: module.TeamPage })),
)
const VideosPage = lazy(() =>
  import('../features/videos').then((module) => ({ default: module.VideosPage })),
)

const LegacyProductRedirect = () => {
  const { slug } = useParams()
  return <Navigate to={slug ? `/${slug}` : '/'} replace />
}

const publishedOr = (path: string, page: ReactNode): ReactNode =>
  isPagePublished(path) ? page : <Navigate to="/" replace />

export const App = () => (
  <div className="ms-page" id="inicio">
    <ScrollManager />
    <SiteHeader />
    <Suspense fallback={<div className="ms-route-wait" />}>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/solucoes" element={<SolutionsPage />} />
        {PRODUCTS.map((product) => (
          <Route
            key={product.slug}
            path={productHref(product.slug)}
            element={<ProductPage slug={product.slug} />}
          />
        ))}
        <Route path="/produtos" element={<LegacyProductRedirect />} />
        <Route path="/produtos/:slug" element={<LegacyProductRedirect />} />
        <Route path="/videos" element={<VideosPage />} />
        <Route path="/clientes" element={publishedOr('/clientes', <ClientsPage />)} />
        <Route path="/suporte" element={<SupportPage />} />
        <Route path="/empresa" element={<CompanyPage />} />
        <Route path="/equipe" element={<TeamPage />} />
        <Route path="/contato" element={publishedOr('/contato', <ContactPage />)} />
        <Route path="/demonstracao" element={<DemoRequestPage />} />
        <Route path="/acessar-sistemas" element={<AccessPage />} />
        <Route path="/politica-de-privacidade" element={<PrivacyPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Suspense>
    <SiteFooter />
    <WhatsappFab />
  </div>
)
