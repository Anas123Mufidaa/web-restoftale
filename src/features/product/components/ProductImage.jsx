import { cn } from '../../../utils/cn'
export function ProductImage({ image, sizes, className, loading = 'lazy', fetchPriority }) {
  return (
    <img
      src={image.src}
      srcSet={image.srcSet}
      sizes={sizes}
      alt={image.alt}
      loading={loading}
      fetchPriority={fetchPriority}
      decoding="async"
      className={cn('h-full w-full object-cover', className)}
    />
  )
}
