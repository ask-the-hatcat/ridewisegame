import { motion } from 'motion/react'
import { Button } from './Button'
import { Chip } from './Chip'
import { cx } from './cx'
import { Spinner } from './Spinner'

type PhotoProps = {
  state?: 'default' | 'loading' | 'error'
  /** The hint image. Without it the Default state shows the Figma placeholder. */
  src?: string
  alt?: string
  onReload?: () => void
  onImageLoad?: () => void
  onImageError?: () => void
  className?: string
}

/**
 * Figma: Photo (83:638). The image fills the whole frame (cropped to fit);
 * the chip stays on top. While the image loads it is already in the page,
 * just hidden, so the browser keeps fetching it.
 */
export function Photo({
  state = 'default',
  src,
  alt = '',
  onReload,
  onImageLoad,
  onImageError,
  className,
}: PhotoProps) {
  return (
    <div
      className={cx(
        'relative flex flex-col items-center justify-center overflow-hidden rounded-md bg-gray-800',
        state === 'loading' ? 'gap-3' : state === 'error' ? 'gap-2.5' : 'gap-1.5',
        className,
      )}
    >
      {src && state !== 'error' && (
        <img
          key={src}
          src={src}
          alt={alt}
          decoding="async"
          onLoad={onImageLoad}
          onError={onImageError}
          className={cx(
            'absolute inset-0 size-full object-cover',
            state === 'default' ? 'opacity-100' : 'opacity-0',
          )}
        />
      )}

      {state === 'default' && !src && (
        <>
          <p className="text-title text-gray-400">PHOTO 01</p>
          <p className="text-caption text-gray-400">brand detail or image</p>
        </>
      )}

      {state === 'loading' && (
        // Shown only if loading takes a moment, so a cached image never flashes it.
        <motion.div
          className="flex flex-col items-center gap-3"
          initial={src ? { opacity: 0 } : false}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.2 }}
        >
          <Spinner size={36} />
          <p className="text-title text-gray-400">Loading…</p>
          <p className="text-caption text-gray-400">picture is on its way</p>
        </motion.div>
      )}

      {state === 'error' && (
        <>
          <p className="text-title text-gray-400">No picture</p>
          <p className="text-caption text-gray-400">The image didn’t load.</p>
          <Button variant="secondary" onClick={onReload}>
            Reload
          </Button>
        </>
      )}

      <Chip className="absolute top-3 left-3">What brand is this?</Chip>
    </div>
  )
}
