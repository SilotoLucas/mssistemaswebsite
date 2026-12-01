import './screen-frame.css'

const SIZES = '(max-width: 1199px) 92vw, 1080px'

type ScreenFrameProps = {
  readonly src: string
  readonly srcSet?: string
  readonly alt: string
  readonly width: number
  readonly height: number
  readonly className?: string
  readonly lazy?: boolean
}

export const ScreenFrame = ({
  src,
  srcSet,
  alt,
  width,
  height,
  className = '',
  lazy = false,
}: ScreenFrameProps) => (
  <figure className={`ms-shot ${className}`}>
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
  </figure>
)
