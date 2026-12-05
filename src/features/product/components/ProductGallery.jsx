import { useEffect, useState } from 'react'
import { ProductImage } from './ProductImage'
import { cn } from '../../../utils/cn'

export function ProductGallery({ images }) {
  const leadSpans = images.length % 2 === 1
  const [activeIndex, setActiveIndex] = useState(null)
  const [zoomed, setZoomed] = useState(false)
  const activeImage = activeIndex === null ? null : images[activeIndex]

  const close = () => {
    setActiveIndex(null)
    setZoomed(false)
  }

  useEffect(() => {
    if (!activeImage) return undefined
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKeyDown = (event) => {
      if (event.key === 'Escape') close()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [activeImage])

  return (
    <>
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
        {images.map((image, index) => (
          <button
            key={image.view}
            type="button"
            aria-label={`Open ${image.view.toLowerCase()} image`}
            onClick={() => {
              setActiveIndex(index)
              setZoomed(false)
            }}
            className={cn(
              'bg-background group relative aspect-square cursor-zoom-in overflow-hidden border-0 p-0',
              index === 0 && leadSpans && 'sm:col-span-2',
            )}
          >
            <ProductImage
              image={image}
              sizes={
                index === 0 && leadSpans
                  ? '(min-width: 701px) 42vw, 100vw'
                  : '(min-width: 701px) 21vw, 50vw'
              }
              loading={index === 0 ? 'eager' : 'lazy'}
              fetchPriority={index === 0 ? 'high' : undefined}
              className="transition-transform duration-500 group-hover:scale-[1.02]"
            />
            <span className="eyebrow absolute right-4 bottom-4 bg-black/70 px-3 py-2 text-white">
              View +
            </span>
          </button>
        ))}
      </div>

      {activeImage && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="product-image-dialog-title"
          className="fixed inset-0 z-50 bg-black/95 p-4 text-white md:p-8"
          onClick={close}
        >
          <div
            className="mx-auto flex h-full max-w-[1600px] flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-4 flex items-center justify-between gap-4">
              <p id="product-image-dialog-title" className="eyebrow m-0">
                {activeImage.view}
              </p>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  className="text-link min-h-[44px] border border-white/40 bg-transparent px-4 text-white"
                  onClick={() => setZoomed((current) => !current)}
                >
                  {zoomed ? 'Zoom out' : 'Zoom in'}
                </button>
                <button
                  type="button"
                  autoFocus
                  className="text-link min-h-[44px] border border-white/40 bg-transparent px-4 text-white"
                  onClick={close}
                >
                  Close
                </button>
              </div>
            </div>

            <div className="min-h-0 flex-1 overflow-auto">
              <button
                type="button"
                aria-label={zoomed ? 'Zoom image out' : 'Zoom image in'}
                className={cn(
                  'flex min-h-full min-w-full border-0 bg-transparent p-0',
                  zoomed
                    ? 'cursor-zoom-out items-start justify-start'
                    : 'cursor-zoom-in items-center justify-center',
                )}
                onClick={() => setZoomed((current) => !current)}
              >
                <img
                  src={activeImage.src}
                  srcSet={activeImage.srcSet}
                  sizes="100vw"
                  alt={activeImage.alt}
                  className={cn(
                    'object-contain transition-[width] duration-300',
                    zoomed ? 'h-auto w-[150%] max-w-none' : 'max-h-full w-auto max-w-full',
                  )}
                />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
