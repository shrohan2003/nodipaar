import { asset } from '../lib/asset'

interface Props {
  name: string
  alt: string
  sizes: string
  className?: string
  /** Set on the first photo a visitor sees, so it loads straight away. */
  priority?: boolean
}

/** Product photos are all 4:5 and saved in three widths. */
export const Photo = ({ name, alt, sizes, className, priority }: Props) => (
  <img
    className={className}
    src={asset(`/photos/${name}-840.avif`)}
    srcSet={[420, 840, 1100].map((w) => `${asset(`/photos/${name}-${w}.avif`)} ${w}w`).join(', ')}
    sizes={sizes}
    width={840}
    height={1050}
    alt={alt}
    loading={priority ? 'eager' : 'lazy'}
    fetchPriority={priority ? 'high' : undefined}
    decoding="async"
  />
)
