import type { ComponentType } from 'react'
import type { ProductSlug } from '../../shared/config/products'
import { SMALL_BUSINESS_MODULES } from '../../shared/config/small-business'
import { solutionHref } from '../../shared/config/solutions-catalog'
import { Icon } from '../../shared/ui/icon'
import { PhoneFrame } from '../../shared/ui/phone-frame'
import { ScreenFrame } from '../../shared/ui/screen-frame'
import { SiteLink } from '../../shared/ui/site-link'
import { APP_SCREENS, DASHBOARD_SHOT, SMALL_BUSINESS_LOGO } from './product-assets'
import './products.css'

type VisualProps = { readonly decorative: boolean; readonly lazy: boolean }

const alt = (decorative: boolean, text: string): string => (decorative ? '' : text)

const SmallBusinessVisual = ({ decorative, lazy }: VisualProps) => (
  <div className="ms-pdv ms-pdv--sb">
    <span className="ms-pdv__glow" aria-hidden="true" />
    <img
      className="ms-pdv__logo"
      src={SMALL_BUSINESS_LOGO.src}
      alt={alt(decorative, SMALL_BUSINESS_LOGO.alt)}
      width={SMALL_BUSINESS_LOGO.width}
      height={SMALL_BUSINESS_LOGO.height}
      loading={lazy ? 'lazy' : undefined}
      draggable={false}
    />
    <ul className="ms-pdv__mods">
      {SMALL_BUSINESS_MODULES.map((item) => (
        <li key={item.label}>
          <SiteLink className="ms-pchip" href={solutionHref(item.solution)}>
            <span className="ms-pchip__ico">
              <Icon name={item.icon} size={16} />
            </span>
            {item.label}
          </SiteLink>
        </li>
      ))}
    </ul>
  </div>
)

const AppVisual = ({ decorative, lazy }: VisualProps) => {
  const [login, home] = APP_SCREENS
  return (
    <div className="ms-pdv ms-pdv--app">
      <span className="ms-pdv__glow" aria-hidden="true" />
      <div className="ms-pdv__duo">
        <PhoneFrame
          className="ms-pdv__ph ms-pdv__ph--back"
          src={login.src}
          srcSet={login.srcSet}
          alt={alt(decorative, login.alt)}
          width={login.width}
          height={login.height}
          lazy={lazy}
        />
        <PhoneFrame
          className="ms-pdv__ph ms-pdv__ph--front"
          src={home.src}
          srcSet={home.srcSet}
          alt={alt(decorative, home.alt)}
          width={home.width}
          height={home.height}
          lazy={lazy}
        />
      </div>
    </div>
  )
}

const DashboardVisual = ({ decorative, lazy }: VisualProps) => (
  <div className="ms-pdv ms-pdv--dash">
    <span className="ms-pdv__glow" aria-hidden="true" />
    <ScreenFrame
      src={DASHBOARD_SHOT.src}
      srcSet={DASHBOARD_SHOT.srcSet}
      alt={alt(decorative, DASHBOARD_SHOT.alt)}
      width={DASHBOARD_SHOT.width}
      height={DASHBOARD_SHOT.height}
      lazy={lazy}
    />
    <span className="ms-pchip ms-pdv__chip ms-pdv__chip--a" aria-hidden="true">
      <span className="ms-pchip__ico">
        <Icon name="chart" size={16} />
      </span>
      Previsto x realizado
    </span>
    <span className="ms-pchip ms-pdv__chip ms-pdv__chip--b" aria-hidden="true">
      <span className="ms-pchip__ico">
        <Icon name="alert" size={16} />
      </span>
      Inadimplência
    </span>
  </div>
)

const VISUALS: Record<ProductSlug, ComponentType<VisualProps>> = {
  smallbusiness: SmallBusinessVisual,
  app: AppVisual,
  dashboard: DashboardVisual,
}

type ProductVisualProps = {
  readonly slug: ProductSlug
  readonly decorative?: boolean
  readonly lazy?: boolean
}

export const ProductVisual = ({ slug, decorative = false, lazy = false }: ProductVisualProps) => {
  const Visual = VISUALS[slug]
  return <Visual decorative={decorative} lazy={lazy} />
}
