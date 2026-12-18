import { Avatar } from './Avatar'
import { cx } from './cx'
import { LinkRow } from './LinkRow'

/** Figma: Contact card (83:494). Avatar + name + pitch + two link rows. */
export function ContactCard({ className }: { className?: string }) {
  return (
    <div className={cx('flex flex-col overflow-hidden rounded-lg bg-gray-800', className)}>
      <div className="flex items-center gap-3.5 px-4 pt-4 pb-3">
        <Avatar />
        <div className="flex min-w-0 flex-1 flex-col gap-[3px]">
          <p className="text-body-bold text-white">Btw, I’m Orli</p>
          <p className="text-caption text-gray-300">Senior Designer here 🤟</p>
        </div>
      </div>
      <p className="px-4 pb-4 text-body text-white">Need some Design? Lets chat!</p>
      <div className="h-px bg-gray-600" />
      <LinkRow network="telegram" />
      <div className="pl-[52px]">
        <div className="h-px bg-gray-600" />
      </div>
      <LinkRow network="instagram" />
    </div>
  )
}
