import type { ReactNode } from 'react'
import { cx } from './cx'

/** Figma: Info card (51:192). */
export function InfoCard({
  title,
  children,
  small = false,
  className,
}: {
  title: ReactNode
  children?: ReactNode
  /** The Intro screen sets the text in Caption 13 instead of Body 16. */
  small?: boolean
  className?: string
}) {
  return (
    <div className={cx('flex flex-col gap-1.5 rounded-md bg-gray-800 p-4', className)}>
      <p className="text-body-bold text-white">{title}</p>
      {children && <p className={small ? 'text-caption text-gray-300' : 'text-body text-gray-300'}>{children}</p>}
    </div>
  )
}
