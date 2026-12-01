import compactUrl from '../../assets/ms-logo-2d-compacto.webp'
import fullUrl from '../../assets/ms-logo-3d-completo.webp'

const ARTWORK = {
  compact: { src: compactUrl, width: 220, height: 109 },
  full: { src: fullUrl, width: 500, height: 295 },
} as const

type BrandMarkProps = { readonly variant: keyof typeof ARTWORK; readonly lazy?: boolean }

export const BrandMark = ({ variant, lazy = false }: BrandMarkProps) => {
  const { src, width, height } = ARTWORK[variant]
  return (
    <img
      className={`ms-mark ms-mark--${variant}`}
      src={src}
      alt="MS Consultoria & Sistemas"
      width={width}
      height={height}
      loading={lazy ? 'lazy' : undefined}
      decoding={lazy ? 'async' : undefined}
    />
  )
}
