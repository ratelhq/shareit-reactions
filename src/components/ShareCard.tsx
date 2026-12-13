import { Clock3, FolderOpen, Link2, Route, Video } from 'lucide-react'
import type { ReactNode } from 'react'
import { toneDisc, toneInk } from '../lib/reactions'
import type { ReactionStore } from '../lib/use-reactions'
import { ReactionControl } from './ReactionControl'

function Chip({ icon, children }: { icon: ReactNode; children: ReactNode }) {
  return (
    <span
      className="flex items-center gap-1.5 rounded-full border px-2 py-[3px] text-[10.5px] font-medium uppercase tracking-[0.06em]"
      style={{ borderColor: 'var(--hairline)', color: 'var(--muted)' }}
    >
      {icon}
      {children}
    </span>
  )
}

/** The card is only here to hold the reaction control in context. */
export function ShareCard({ store }: { store: ReactionStore }) {
  return (
    <article
      className="rounded-[22px] border"
      style={{ background: 'var(--surface)', borderColor: 'var(--hairline)' }}
    >
      <div className="p-4 pb-3.5">
        <div className="flex flex-wrap items-center gap-1.5">
          <Chip icon={<FolderOpen size={11} strokeWidth={1.9} />}>Data Engineering</Chip>
          <Chip icon={<Video size={11} strokeWidth={1.9} />}>Video</Chip>
        </div>

        <h1 className="mt-3 text-[16.5px] font-semibold leading-snug tracking-[-0.01em]">
          2. MapReduce Framework
        </h1>
        <p className="mt-1 text-[13px] leading-[1.55]" style={{ color: 'var(--muted)' }}>
          Understanding distributed processing with Map, Shuffle &amp; Sort, and Reduce phases.
        </p>

        <div className="mt-3 flex items-start gap-2">
          <span
            className="mt-px grid h-6 w-6 shrink-0 place-items-center rounded-full border text-[10px] font-semibold"
            style={{ borderColor: 'var(--hairline-strong)', color: 'var(--muted)' }}
          >
            8
          </span>
          <div className="min-w-0">
            <div
              className="flex items-center gap-1.5 text-[10.5px] font-medium uppercase tracking-[0.08em]"
              style={{ color: 'var(--muted)' }}
            >
              <Route size={11} strokeWidth={1.9} />
              <span className="truncate">Thread of 12 steps · step 8 of 12</span>
            </div>
            <div
              className="mt-1 flex min-w-0 items-center gap-1.5 text-[12.5px]"
              style={{ color: 'var(--muted)' }}
            >
              <Link2 size={11} strokeWidth={1.9} className="shrink-0" />
              <span className="truncate">Linked to: Installing Hadoop Part 4</span>
              <span dir="rtl" className="shrink-0">
                توزيع الأجزاء
              </span>
            </div>
          </div>
        </div>
      </div>

      <div
        className="flex items-center justify-between border-t px-4 py-2.5"
        style={{ borderColor: 'var(--hairline)' }}
      >
        <div className="flex items-center gap-2">
          <span
            className="grid h-6 w-6 place-items-center rounded-full text-[9.5px] font-semibold"
            style={{ background: toneDisc('rose'), color: toneInk('rose') }}
          >
            AC
          </span>
          <span className="text-[11.5px] font-semibold uppercase tracking-[0.06em]">Admin</span>
          <span className="text-[11.5px]" style={{ color: 'var(--hint)' }}>
            ·
          </span>
          <span className="text-[11.5px]" style={{ color: 'var(--muted)' }}>
            youtube.com
          </span>
        </div>
        <span className="flex items-center gap-1 text-[11px]" style={{ color: 'var(--hint)' }}>
          <Clock3 size={11} strokeWidth={1.9} />
          Sep 3
        </span>
      </div>

      <div className="px-2.5 pb-2.5">
        <ReactionControl store={store} />
      </div>
    </article>
  )
}
