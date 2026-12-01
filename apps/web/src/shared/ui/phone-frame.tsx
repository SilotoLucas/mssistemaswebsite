import type { CSSProperties } from 'react'
import './phone-frame.css'

const SIZES = '(max-width: 767px) 220px, 280px'

type PhoneFrameProps = {
  readonly src: string
  readonly srcSet?: string
  readonly alt: string
  readonly width: number
  readonly height: number
  readonly className?: string
  readonly lazy?: boolean
}

const SCREEN_WIDTH = 0.96
const BEZEL_HEIGHT = 0.13

export const PhoneFrame = ({
  src,
  srcSet,
  alt,
  width,
  height,
  className = '',
  lazy = false,
}: PhoneFrameProps) => (
  <div
    className={`ms-phone ${className}`}
    style={{ '--ar': `1 / ${(SCREEN_WIDTH * height) / width + BEZEL_HEIGHT}` } as CSSProperties}
  >
    <div className="ms-phone__body">
      <span className="ms-phone__cam" aria-hidden="true" />
      <img
        src={src}
        srcSet={srcSet}
        sizes={srcSet ? SIZES : undefined}
        alt={alt}
        width={width}
        height={height}
        loading={lazy ? 'lazy' : undefined}
        draggable={false}
      />
    </div>
  </div>
)
