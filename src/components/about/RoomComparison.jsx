import { MoveHorizontal } from 'lucide-react'
import { useState } from 'react'
import Photo from '../common/Photo'

/** Drag across, or use the arrow keys, to uncover the finished room. */
export default function RoomComparison() {
  const [position, setPosition] = useState(52)

  return (
    <figure>
      <div className="relative aspect-4/5 overflow-hidden sm:aspect-4/3 lg:aspect-video">
        <Photo image="roomBare" sizes="100vw" className="size-full" />
        <div className="absolute inset-0" style={{ clipPath: `inset(0 0 0 ${position}%)` }}>
          <Photo image="roomDressed" sizes="100vw" className="size-full" />
        </div>
        <input
          type="range"
          min="0"
          max="100"
          value={position}
          onChange={(event) => setPosition(Number(event.target.value))}
          aria-label="Compare the empty room with the finished room"
          aria-valuetext={`${100 - position}% of the finished room shown`}
          className="compare-range peer absolute inset-0 z-10 size-full"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 w-px bg-soft peer-focus-visible:w-1"
          style={{ left: `${position}%` }}
        >
          <span className="absolute top-1/2 left-1/2 grid size-14 -translate-1/2 place-items-center rounded-full bg-soft text-obsidian">
            <MoveHorizontal size={22} strokeWidth={1.5} />
          </span>
        </div>
      </div>
      <figcaption className="shell flex justify-between gap-6 pt-4 text-sm">
        <span>Before styling</span>
        <span className="text-obsidian/75">Concept images. Drag to compare.</span>
        <span>After styling</span>
      </figcaption>
    </figure>
  )
}
