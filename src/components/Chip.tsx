import type { ReactNode } from 'react'
import { cx } from './cx'

/** Figma: Chip (51:188). Orange, radius 4, Caption Bold 13 in black. */
export function Chip({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={cx(
        'inline-flex rounded-sm bg-orange-500 px-2.5 py-1.5 text-caption-bold whitespace-nowrap text-black',
        className,
      )}
    >
      {children}
    </span>
  )
}
