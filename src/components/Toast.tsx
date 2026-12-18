import type { ReactNode } from 'react'
import { cx } from './cx'

/** Figma: Toast (63:466). White card with a colored bar on the left. */
export function Toast({
  type = 'error',
  children,
  className,
}: {
  type?: 'error' | 'info'
  children: ReactNode
  className?: string
}) {
  return (
    <div
      role={type === 'error' ? 'alert' : 'status'}
      className={cx('flex items-start gap-3 rounded-md bg-white py-2.5 pr-4 pl-2.5', className)}
    >
      <div
        className={cx(
          'w-[5px] shrink-0 self-stretch rounded-[3px]',
          type === 'error' ? 'bg-red-500' : 'bg-lime-500',
        )}
      />
      <p className="min-w-0 flex-1 text-body-bold text-black">{children}</p>
    </div>
  )
}
