import type { ReactNode } from 'react'
import { cx } from './cx'

/** Figma: Info card (51:192). */
export function InfoCard({
  title,
  children,
  className,
}: {
  title: ReactNode
  children: ReactNode
  className?: string
}) {
  return (
    <div className={cx('flex flex-col gap-1.5 rounded-md bg-gray-800 p-4', className)}>
      <p className="text-body-bold text-white">{title}</p>
      <p className="text-body text-gray-300">{children}</p>
    </div>
  )
}
