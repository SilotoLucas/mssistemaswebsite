import appHome from '../../assets/app/app-inicio.webp'
import appHome400 from '../../assets/app/app-inicio-400.webp'
import appHome560 from '../../assets/app/app-inicio-560.webp'
import appReminder from '../../assets/app/app-lembrete.webp'
import appReminder400 from '../../assets/app/app-lembrete-400.webp'
import appReminder560 from '../../assets/app/app-lembrete-560.webp'
import appLogin from '../../assets/app/app-login.webp'
import appLogin400 from '../../assets/app/app-login-400.webp'
import appLogo from '../../assets/app/ms-app-logo.webp'
import dashboardShot from '../../assets/ms-dashboard.webp'
import dashboardShot700 from '../../assets/ms-dashboard-700.webp'
import smallBusinessLogo from '../../assets/smallbusiness-logo.webp'

export const DASHBOARD_SHOT = {
  src: dashboardShot,
  srcSet: `${dashboardShot700} 700w, ${dashboardShot} 1350w`,
  width: 1350,
  height: 608,
  alt: 'Tela do MS Dashboard com os gráficos de fluxo previsto e realizado e de inadimplência',
} as const

export const SMALL_BUSINESS_LOGO = {
  src: smallBusinessLogo,
  width: 560,
  height: 560,
  alt: 'SmallBusiness, sistema de gestão',
} as const

export const APP_LOGO = {
  src: appLogo,
  width: 192,
  height: 185,
  alt: 'Ícone do MS App',
} as const

export const APP_SCREENS = [
  {
    key: 'login',
    src: appLogin,
    srcSet: `${appLogin400} 400w, ${appLogin} 566w`,
    width: 566,
    height: 1260,
    alt: 'Tela de acesso do MS App, com o campo de acesso do associado',
  },
  {
    key: 'inicio',
    src: appHome,
    srcSet: `${appHome400} 400w, ${appHome560} 560w, ${appHome} 745w`,
    width: 745,
    height: 1485,
    alt: 'Tela inicial do MS App com as parcelas e os atalhos para plano, dependentes, financeiro e carteirinha. Dados de exemplo.',
  },
  {
    key: 'lembrete',
    src: appReminder,
    srcSet: `${appReminder400} 400w, ${appReminder560} 560w, ${appReminder} 746w`,
    width: 746,
    height: 1441,
    alt: 'Aviso do MS App lembrando que a parcela vence em breve. Dados de exemplo.',
  },
] as const
