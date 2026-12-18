import { cx } from './cx'

export type SegmentState = 'done' | 'current' | 'upcoming' | 'skipped'

const fill: Record<SegmentState, string> = {
  done: 'bg-lime-500',
  current: 'bg-white',
  upcoming: 'bg-gray-600',
  skipped: 'bg-lime-500 opacity-35',
}

/** Figma: Progress segment (51:175). 4 high, radius 2. */
export function ProgressSegment({ state, className }: { state: SegmentState; className?: string }) {
  return <div className={cx('h-1 w-[18px] rounded-[2px]', fill[state], className)} />
}
