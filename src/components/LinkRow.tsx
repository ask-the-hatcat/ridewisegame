import instagramIcon from '../assets/icons/instagram.svg'
import telegramIcon from '../assets/icons/telegram.webp'
import { cx } from './cx'

const networks = {
  telegram: { label: 'Telegram', handle: '@catlives6', href: 'https://t.me/catlives6' },
  instagram: { label: 'Instagram', handle: 'orli.korob', href: 'https://www.instagram.com/orli.korob/' },
} as const

/** Figma: Link row (83:488). 54 high, side padding 16. */
export function LinkRow({
  network,
  className,
}: {
  network: keyof typeof networks
  className?: string
}) {
  const { label, handle, href } = networks[network]
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={cx('flex h-[54px] items-center gap-3 px-4', className)}
    >
      <span className="flex size-6 shrink-0 items-center justify-center">
        {network === 'telegram' ? (
          <img src={telegramIcon} alt="" width={22} height={22} className="size-[22px] rounded-full" />
        ) : (
          <img src={instagramIcon} alt="" width={17.6} height={17.6} className="size-[17.6px]" />
        )}
      </span>
      <span className="min-w-0 flex-1 text-body-bold text-white">{handle}</span>
      <span className="shrink-0 text-caption text-gray-400">{label}</span>
      <span aria-hidden className="shrink-0 text-body-bold text-lime-500">
        ↗
      </span>
    </a>
  )
}
