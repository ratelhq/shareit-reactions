import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { X } from 'lucide-react'
import { REACTION_BY_ID, ReactionGlyph, toneDisc, toneInk, type ReactionId } from '../lib/reactions'
import { spring } from '../lib/springs'
import { relativeTime, useIsMobile, useNow } from '../lib/time'
import type { ReactionStore } from '../lib/use-reactions'

type Props = {
  open: boolean
  onClose: () => void
  store: ReactionStore
  cardTitle: string
}

type Filter = 'all' | ReactionId

export function WhoReactedPanel({ open, onClose, store, cardTitle }: Props) {
  const isMobile = useIsMobile()
  const now = useNow(15_000)
  const reduce = useReducedMotion()
  const [filter, setFilter] = useState<Filter>('all')

  useEffect(() => {
    if (!open) setFilter('all')
  }, [open])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    document.body.classList.add('no-scroll')
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.classList.remove('no-scroll')
    }
  }, [open, onClose])

  const rows = filter === 'all' ? store.reactors : store.reactors.filter((r) => r.reaction === filter)

  const tabs: { key: Filter; label: string; count: number }[] = [
    { key: 'all', label: 'All', count: store.total },
    ...store.types.map((t) => ({ key: t.id as Filter, label: REACTION_BY_ID[t.id].label, count: t.count })),
  ]

  const body = (
    <>
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h2 className="text-[15.5px] font-semibold tracking-[-0.01em]">People who reacted</h2>
          <p className="mt-0.5 truncate text-[12px]" style={{ color: 'var(--muted)' }}>
            {cardTitle}
          </p>
        </div>
        {!isMobile && (
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="-mr-1 -mt-1 grid h-8 w-8 place-items-center rounded-full"
            style={{ color: 'var(--muted)' }}
          >
            <X size={16} strokeWidth={1.9} />
          </button>
        )}
      </div>

      <div className="mt-3 flex items-center gap-1 overflow-x-auto" style={{ scrollbarWidth: 'none' }}>
        {tabs.map((t) => {
          const active = filter === t.key
          const def = t.key === 'all' ? null : REACTION_BY_ID[t.key]
          return (
            <button
              key={t.key}
              type="button"
              onClick={() => setFilter(t.key)}
              aria-pressed={active}
              aria-label={def ? `Filter by ${def.label}` : 'Show every reaction'}
              className="relative flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-1.5 text-[12.5px]"
              style={{ color: active ? 'var(--ink)' : 'var(--muted)' }}
            >
              {def ? (
                <ReactionGlyph id={def.id} size={15} style={{ color: toneInk(def.tone) }} />
              ) : (
                <span>{t.label}</span>
              )}
              <span className="tnum">{t.count}</span>
              {active && (
                <motion.span
                  layoutId="tab-line"
                  transition={reduce ? { duration: 0.1 } : spring.settle}
                  className="absolute inset-x-1.5 -bottom-[3px] h-[1.5px] rounded-full"
                  style={{ background: 'var(--ink)' }}
                />
              )}
            </button>
          )
        })}
      </div>

      <div
        className="mt-2 flex items-center justify-between text-[10.5px] uppercase tracking-[0.08em]"
        style={{ color: 'var(--hint)' }}
      >
        <span>
          {rows.length} {rows.length === 1 ? 'reaction' : 'reactions'}
        </span>
        <span>newest first</span>
      </div>

      <ul
        className="mt-1 overflow-y-auto"
        style={{ maxHeight: isMobile ? '46vh' : 280, scrollbarWidth: 'none' }}
      >
        <AnimatePresence initial={false}>
          {rows.map((r, i) => (
            <motion.li
              key={`${r.person.id}-${r.reaction}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={
                reduce ? { duration: 0.1 } : { ...spring.settle, delay: Math.min(i * 0.035, 0.2) }
              }
              className="flex items-center gap-3 py-2.5"
            >
              <span
                className="relative grid h-9 w-9 shrink-0 place-items-center rounded-full text-[12px] font-semibold"
                style={{ background: toneDisc(r.person.tone), color: toneInk(r.person.tone) }}
              >
                {r.person.initials}
                <span
                  className="absolute grid place-items-center rounded-full"
                  style={{
                    width: 17,
                    height: 17,
                    right: -2,
                    bottom: -2,
                    background: 'var(--surface)',
                  }}
                >
                  <ReactionGlyph id={r.reaction} size={11} strokeWidth={2.1} style={{ color: toneInk(r.person.tone) }} />
                </span>
              </span>

              <div className="min-w-0 flex-1">
                <div className="flex items-baseline gap-1.5">
                  <span className="truncate text-[13.5px] font-medium">{r.person.name}</span>
                  <span className="tnum text-[11px]" style={{ color: 'var(--hint)' }}>
                    #{r.index}
                  </span>
                </div>
                <div className="mt-0.5 text-[11.5px]" style={{ color: 'var(--muted)' }}>
                  {r.person.role}
                  <span style={{ color: 'var(--hint)' }}> · </span>
                  {relativeTime(r.at, now)}
                </div>
              </div>

              {r.person.id === 'you' ? (
                <button
                  type="button"
                  onClick={() => store.remove(r.person.id)}
                  aria-label={`Remove your ${REACTION_BY_ID[r.reaction].label}`}
                  className="grid h-7 w-7 shrink-0 place-items-center rounded-full"
                  style={{ color: 'var(--hint)' }}
                >
                  <X size={14} strokeWidth={1.9} />
                </button>
              ) : (
                <ReactionGlyph
                  id={r.reaction}
                  size={16}
                  style={{ color: 'var(--muted)' }}
                />
              )}
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
    </>
  )

  return createPortal(
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            key="veil"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={onClose}
            className="fixed inset-0 z-40"
            style={{ background: 'var(--veil)', backdropFilter: 'blur(2px)' }}
          />

          {isMobile ? (
            <div className="pointer-events-none fixed inset-0 z-50 flex flex-col justify-end">
              <motion.div
                key="sheet"
                role="dialog"
                aria-modal="true"
                aria-label="People who reacted"
                initial={{ y: '100%' }}
                animate={{ y: 0 }}
                exit={{ y: '100%' }}
                transition={reduce ? { duration: 0.14 } : spring.sheet}
                drag="y"
                dragDirectionLock
                dragConstraints={{ top: 0, bottom: 0 }}
                dragElastic={{ top: 0, bottom: 0.5 }}
                onDragEnd={(_, info) => {
                  if (info.offset.y > 90 || info.velocity.y > 650) onClose()
                }}
                className="pointer-events-auto rounded-t-[26px] border-t px-5 pb-7 pt-2.5"
                style={{
                  background: 'var(--surface)',
                  borderColor: 'var(--hairline)',
                  boxShadow: 'var(--shadow-pop)',
                }}
              >
                <div className="mx-auto mb-3 h-1 w-9 rounded-full" style={{ background: 'var(--hairline-strong)' }} />
                {body}
              </motion.div>
            </div>
          ) : (
            <div className="pointer-events-none fixed inset-0 z-50 grid place-items-center p-6">
              <motion.div
                key="dialog"
                role="dialog"
                aria-modal="true"
                aria-label="People who reacted"
                initial={{ opacity: 0, scale: 0.95, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.97, y: 6 }}
                transition={reduce ? { duration: 0.12 } : spring.panel}
                className="pointer-events-auto w-full max-w-[400px] rounded-[26px] border px-5 pb-4 pt-5"
                style={{
                  background: 'var(--surface)',
                  borderColor: 'var(--hairline)',
                  boxShadow: 'var(--shadow-pop)',
                }}
              >
                {body}
              </motion.div>
            </div>
          )}
        </>
      )}
    </AnimatePresence>,
    document.body,
  )
}
