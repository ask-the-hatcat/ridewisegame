import type { ReactNode } from 'react'
import { cx } from './cx'

/** Figma: Sticker (51:190). Pink, radius 4, Label 16 in white. */
export function Sticker({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={cx(
        'inline-flex rounded-sm bg-pink-500 px-3 py-2 text-label whitespace-nowrap text-white',
        className,
      )}
    >
      {children}
    </span>
  )
}
