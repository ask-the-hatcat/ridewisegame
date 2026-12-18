import { motion } from 'motion/react'
import type { ReactNode } from 'react'
import { Button } from './Button'
import { DEFAULT_CHIP } from '../hints'
import { Chip } from './Chip'
import { cx } from './cx'
import { Spinner } from './Spinner'

type PhotoProps = {
  state?: 'default' | 'loading' | 'error'
  /** The hint (see HintArt). Without it the Default state shows the Figma placeholder. */
  children?: ReactNode
  onReload?: () => void
  /** Text in the chip. Default: the question. */
  chip?: string
  className?: string
}

/**
 * Figma: Photo (83:638). The hint fills the whole frame; the chip stays on top.
 * While the hint loads it is already in the page, just hidden.
 */
export function Photo({ state = 'default', children, onReload, chip = DEFAULT_CHIP, className }: PhotoProps) {
  return (
    <div
      className={cx(
        'relative flex flex-col items-center justify-center overflow-hidden rounded-md bg-gray-800',
        state === 'loading' ? 'gap-3' : state === 'error' ? 'gap-2.5' : 'gap-1.5',
        className,
      )}
    >
      {children && state !== 'error' && (
        <div className={cx('absolute inset-0', state === 'default' ? 'opacity-100' : 'opacity-0')}>{children}</div>
      )}

      {state === 'default' && !children && (
        <>
          <p className="text-title text-gray-400">PHOTO 01</p>
          <p className="text-caption text-gray-400">brand detail or image</p>
        </>
      )}

      {state === 'loading' && (
        // Shown only if loading takes a moment, so a cached image never flashes it.
        <motion.div
          className="flex flex-col items-center gap-3"
          initial={children ? { opacity: 0 } : false}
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

      <Chip className="absolute top-3 left-3">{chip}</Chip>
    </div>
  )
}
