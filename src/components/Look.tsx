import { asset } from '../lib/asset'

interface Props {
  name: string
  alt: string
  /** Height divided by width. */
  ratio: number
  sizes: string
  className?: string
  priority?: boolean
}

/** Full-frame campaign photos, saved in three widths in /public/look. */
export const Look = ({ name, alt, ratio, sizes, className, priority }: Props) => (
  <img
    className={className}
    src={asset(`/look/${name}-1100.avif`)}
    srcSet={[640, 1100, 1800].map((w) => `${asset(`/look/${name}-${w}.avif`)} ${w}w`).join(', ')}
    sizes={sizes}
    width={1100}
    height={Math.round(1100 * ratio)}
    alt={alt}
    loading={priority ? 'eager' : 'lazy'}
    fetchPriority={priority ? 'high' : undefined}
    decoding="async"
  />
)
