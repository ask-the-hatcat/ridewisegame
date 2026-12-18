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
  className?: string
}

/**
 * Figma: Photo (83:638). The chip stays on top. The hints are square and some
 * have text close to the edge, so the image is fitted whole, not cropped.
 */
export function Photo({ state = 'default', src, alt = '', onReload, className }: PhotoProps) {
  return (
    <div
      className={cx(
        'relative flex flex-col items-center justify-center overflow-hidden rounded-md bg-gray-800',
        state === 'loading' ? 'gap-3' : state === 'error' ? 'gap-2.5' : 'gap-1.5',
        className,
      )}
    >
      {state === 'default' &&
        (src ? (
          <img src={src} alt={alt} className="absolute inset-0 size-full rounded-md object-contain" />
        ) : (
          <>
            <p className="text-title text-gray-400">PHOTO 01</p>
            <p className="text-caption text-gray-400">brand detail or image</p>
          </>
        ))}

      {state === 'loading' && (
        <>
          <Spinner size={36} />
          <p className="text-title text-gray-400">Loading…</p>
          <p className="text-caption text-gray-400">picture is on its way</p>
        </>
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
