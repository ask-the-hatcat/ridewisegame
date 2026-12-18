import { ProgressSegment, type SegmentState } from './ProgressSegment'

/** Question progress: 16 segments sharing the width, 4 px apart. */
export function Progress({ states }: { states: SegmentState[] }) {
  return (
    <div className="flex h-3 shrink-0 gap-1 px-5 py-1">
      {states.map((state, i) => (
        <ProgressSegment key={i} state={state} className="w-auto min-w-0 flex-1" />
      ))}
    </div>
  )
}
