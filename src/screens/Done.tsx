import { Chip } from '../components/Chip'
import { ContactCard } from '../components/ContactCard'
import { InfoCard } from '../components/InfoCard'
import { TOTAL } from '../quiz'

/** Figma: 05 Success (51:609). No way back into the quiz. */
export function Done() {
  return (
    <div className="flex min-h-full flex-col justify-between gap-4 px-5 pt-6 pb-[57px]">
      <div className="flex flex-col gap-4">
        <div className="flex flex-col items-start gap-4">
          <p className="text-label text-white">RideWise</p>
          <Chip>
            {TOTAL} / {TOTAL}
          </Chip>
          <h1 className="text-display text-lime-500">Done.</h1>
          <p className="text-subtitle text-white">Answers are in. No edits now.</p>
          <p className="text-body text-gray-300">
            We’ll announce the results a bit later in our Telegram channel:
          </p>
        </div>
        <a href="https://t.me/motoMentor" target="_blank" rel="noopener noreferrer" className="block">
          <InfoCard title="@motoMentor" />
        </a>
      </div>
      <ContactCard />
    </div>
  )
}
