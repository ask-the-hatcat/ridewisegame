import { GifCard } from '../components/GifCard'
import { Sticker } from '../components/Sticker'

/**
 * Figma: 04b Counting, keyframe 4 (63:474) — the settled state.
 * The animation itself comes in phase 3.
 */
export function Counting({ gifSrc }: { gifSrc?: string }) {
  return (
    <div className="flex min-h-full flex-col items-center justify-center gap-7 px-5 pb-[60px]">
      <div className="relative h-[340px] w-[330px] shrink-0">
        <GifCard src={gifSrc} className="absolute top-5 left-[29px] rotate-4" />
        <Sticker className="absolute top-[11px] left-[218px] rotate-10">hold on</Sticker>
      </div>
      <div className="flex flex-col items-center gap-2 text-center">
        <p className="text-heading text-lime-500">Counting</p>
        <p className="text-body text-gray-300">Sending your answers...</p>
      </div>
    </div>
  )
}
