import type { ReactNode } from 'react'
import { cx } from './cx'

/** Figma: QR slot (83:525). 180 px white square; the real QR code arrives in phase 2. */
export function QrSlot({ children, className }: { children?: ReactNode; className?: string }) {
  return (
    <div
      className={cx(
        'flex size-[180px] shrink-0 flex-col items-center justify-center gap-1 overflow-hidden rounded-lg bg-white',
        className,
      )}
    >
      {children ?? (
        <>
          <p className="text-heading text-black">QR</p>
          <p className="text-caption text-gray-400">link to this page</p>
        </>
      )}
    </div>
  )
}
