import { Button } from '../components/Button'
import { ExampleCard } from '../components/ExampleCard'
import { InfoCard } from '../components/InfoCard'
import { Sticker } from '../components/Sticker'

/** Figma: 01 Intro (58:311). */
export function Intro({ onStart }: { onStart: () => void }) {
  return (
    <div className="flex min-h-full flex-col justify-between gap-6 px-5 pt-6 pb-7">
      <div className="flex flex-col gap-4">
        <p className="text-label text-white">RideWise</p>
        <div className="relative">
          <h1 className="text-display text-lime-500">Moto IQ</h1>
          <Sticker className="absolute top-[-7px] left-[221px] rotate-8">16 brands</Sticker>
        </div>
        <div className="flex flex-col gap-[54px]">
          <div className="text-body text-gray-300">
            <p>We’ll show you 16 pictures. Each one hints at a motorcycle brand.</p>
            <p className="mt-[1.4em]">Guess it and type the name.</p>
          </div>
          {/* The example pair: picture tilted left, answer tilted right, overlapping. */}
          <div aria-hidden className="relative mx-auto h-[238px] w-[350px] shrink-0">
            <ExampleCard side="picture" className="absolute top-[21px] left-[36px] -rotate-8" />
            <ExampleCard side="answer" className="absolute top-[14px] left-[179px] rotate-8" />
          </div>
        </div>
      </div>
      <div className="flex flex-col gap-2.5">
        <InfoCard title="No cheating." small>
          We can’t check. But it’s way more fun to play it out with each other than with AI.
        </InfoCard>
        <Button className="w-full" onClick={onStart}>
          Start
        </Button>
      </div>
    </div>
  )
}
