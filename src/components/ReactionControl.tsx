import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type MotionValue,
} from 'framer-motion'
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { Plus } from 'lucide-react'
import {
  REACTIONS,
  REACTION_BY_ID,
  ReactionGlyph,
  toneDisc,
  toneInk,
  type ReactionId,
} from '../lib/reactions'
import { magnifySpring, spring } from '../lib/springs'
import type { ReactionStore } from '../lib/use-reactions'
import { AvatarStack } from './AvatarStack'
import { CountRoll } from './CountRoll'
import { WhoReactedPanel } from './WhoReactedPanel'

const MARK = 34
const GAP = 2

type Ghost = { id: ReactionId; from: DOMRect; to: DOMRect }

export function ReactionControl({ store }: { store: ReactionStore }) {
  const [open, setOpen] = useState(false)
  const [panel, setPanel] = useState(false)
  const [hovered, setHovered] = useState<ReactionId | null>(null)
  const [ghost, setGhost] = useState<Ghost | null>(null)
  const [pulse, setPulse] = useState(0)

  const markRef = useRef<HTMLSpanElement | null>(null)
  const cursorX = useMotionValue(-9999)
  const reduce = useReducedMotion()

  const leadId = hovered ?? store.leading
  const leadDef = leadId ? REACTION_BY_ID[leadId] : null

  const close = useCallback(() => {
    setOpen(false)
    setHovered(null)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, close])

  /** the pick: the chosen mark flies into the leading circle, then the state commits */
  const pickFrom = (id: ReactionId, el: HTMLElement) => {
    const to = markRef.current?.getBoundingClientRect()
    const animate = Boolean(to) && !reduce
    if (animate && to) setGhost({ id, from: el.getBoundingClientRect(), to })
    setOpen(false)
    setHovered(null)
    const delay = animate ? 220 : 0
    window.setTimeout(() => {
      store.pick(id)
      setPulse((n) => n + 1)
      setGhost(null)
    }, delay)
  }

  return (
    <div className="relative">
      <motion.div
        layout
        transition={reduce ? { duration: 0.12 } : spring.dock}
        className="relative flex h-12 w-full items-center gap-2 rounded-full border px-2"
        style={{
          borderColor: open ? 'var(--hairline-strong)' : 'var(--hairline)',
          background: 'var(--surface)',
        }}
      >
        {/* whole-pill tap target: opens the dock, never covers card content */}
        <button
          type="button"
          aria-label={open ? 'Close the reactions' : 'Add a reaction'}
          aria-expanded={open}
          onClick={() => (open ? close() : setOpen(true))}
          className="absolute inset-0 rounded-full"
        />

        {/* the leading circular mark: the card's leading reaction, and a live preview while you hover */}
        <span
          ref={markRef}
          className="pointer-events-none relative z-10 grid h-9 w-9 shrink-0 place-items-center rounded-full"
          style={{
            background: leadDef ? toneDisc(leadDef.tone) : 'var(--surface-2)',
            transition: 'background 260ms ease',
          }}
        >
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.span
              key={leadId ?? 'none'}
              initial={{ scale: 0.5, opacity: 0, rotate: -8 }}
              animate={{ scale: 1, opacity: 1, rotate: 0 }}
              exit={{ scale: 0.72, opacity: 0 }}
              transition={reduce ? { duration: 0.1 } : spring.bloom}
              className="grid place-items-center"
            >
              {leadDef ? (
                <ReactionGlyph id={leadDef.id} size={19} style={{ color: toneInk(leadDef.tone) }} />
              ) : (
                <Plus size={17} strokeWidth={1.9} style={{ color: 'var(--hint)' }} aria-hidden />
              )}
            </motion.span>
          </AnimatePresence>

          {/* one ring, only when a pick lands */}
          <AnimatePresence>
            {pulse > 0 && (
              <motion.span
                key={pulse}
                initial={{ scale: 0.9, opacity: 0.5 }}
                animate={{ scale: 1.75, opacity: 0 }}
                transition={{ duration: 0.55, ease: 'easeOut' }}
                onAnimationComplete={() => setPulse((n) => (n === pulse ? 0 : n))}
                className="pointer-events-none absolute inset-0 rounded-full"
                style={{ border: '1.5px solid var(--hairline-strong)' }}
              />
            )}
          </AnimatePresence>
        </span>

        {/* what the leading mark means, spelled out while idle */}
        <div className="pointer-events-none relative z-10 flex h-full items-center overflow-hidden">
          <AnimatePresence initial={false}>
            {!open && store.leading && (
              <motion.span
                key={store.leading}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={reduce ? { duration: 0.1 } : spring.settle}
                className="whitespace-nowrap text-[12.5px] font-medium"
                style={{ color: 'var(--muted)' }}
              >
                {REACTION_BY_ID[store.leading].label}
              </motion.span>
            )}
          </AnimatePresence>
        </div>

        <div
          className={`pointer-events-none relative z-10 flex h-full flex-1 items-center ${
            open ? 'justify-stretch' : 'justify-end'
          }`}
          onPointerMove={(e) => cursorX.set(e.clientX)}
          onPointerLeave={() => cursorX.set(-9999)}
        >
          <AnimatePresence mode="popLayout" initial={false}>
            {open ? (
              <motion.div
                key="dock"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.12 }}
                className="pointer-events-auto w-full"
              >
                <DockRow
                  cursorX={cursorX}
                  hovered={hovered}
                  viewerReaction={store.viewerReaction}
                  onHover={setHovered}
                  onPick={pickFrom}
                  reduce={Boolean(reduce)}
                />
              </motion.div>
            ) : (
              <motion.div
                key="summary"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.12 }}
                className="pointer-events-auto flex items-center"
              >
                {store.total > 0 ? (
                  <button
                    type="button"
                    onClick={() => setPanel(true)}
                    aria-label={`See the ${store.total} people who reacted`}
                    className="pointer-events-auto flex items-center gap-2 rounded-full py-1 pl-1 pr-1.5"
                  >
                    <AvatarStack reactors={store.reactors} />
                    <CountRoll total={store.total} />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => setOpen(true)}
                    className="pointer-events-auto pr-2 text-[12.5px] italic"
                    style={{ color: 'var(--hint)' }}
                  >
                    Be the first to react
                  </button>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>

      {ghost &&
        createPortal(
          <motion.span
            className="pointer-events-none fixed z-[60] grid place-items-center rounded-full"
            style={{
              left: ghost.from.left,
              top: ghost.from.top,
              width: ghost.from.width,
              height: ghost.from.height,
              background: toneDisc(REACTION_BY_ID[ghost.id].tone),
            }}
            initial={{ x: 0, y: 0, scale: 1, opacity: 1 }}
            animate={{
              x: ghost.to.left + ghost.to.width / 2 - (ghost.from.left + ghost.from.width / 2),
              y: ghost.to.top + ghost.to.height / 2 - (ghost.from.top + ghost.from.height / 2),
              scale: (ghost.to.width / ghost.from.width) * 0.98,
            }}
            transition={reduce ? { duration: 0.1 } : spring.pick}
          >
            <ReactionGlyph
              id={ghost.id}
              size={19}
              style={{ color: toneInk(REACTION_BY_ID[ghost.id].tone) }}
            />
          </motion.span>,
          document.body,
        )}

      <WhoReactedPanel
        open={panel}
        onClose={() => setPanel(false)}
        store={store}
        cardTitle="2. MapReduce Framework"
      />
    </div>
  )
}

type DockRowProps = {
  cursorX: MotionValue<number>
  hovered: ReactionId | null
  viewerReaction: ReactionId | null
  onHover: (id: ReactionId | null) => void
  onPick: (id: ReactionId, el: HTMLElement) => void
  reduce: boolean
}

function DockRow({ cursorX, hovered, viewerReaction, onHover, onPick, reduce }: DockRowProps) {
  const rowRef = useRef<HTMLDivElement | null>(null)
  const [geometry, setGeometry] = useState({ left: 0, step: MARK + GAP })

  useLayoutEffect(() => {
    const measure = () => {
      const el = rowRef.current
      if (!el) return
      const rect = el.getBoundingClientRect()
      const gap = Math.max(0, (rect.width - REACTIONS.length * MARK) / (REACTIONS.length - 1))
      setGeometry({ left: rect.left, step: MARK + gap })
    }
    measure()
    const t = window.setTimeout(measure, 260)
    window.addEventListener('resize', measure)
    return () => {
      window.clearTimeout(t)
      window.removeEventListener('resize', measure)
    }
  }, [])

  return (
    <div ref={rowRef} className="flex w-full items-center justify-between">
      {REACTIONS.map((def, i) => (
        <DockMark
          key={def.id}
          index={i}
          rowLeft={geometry.left}
          step={geometry.step}
          id={def.id}
          cursorX={cursorX}
          active={hovered === def.id || viewerReaction === def.id}
          onHover={onHover}
          onPick={onPick}
          reduce={reduce}
        />
      ))}
    </div>
  )
}

type DockMarkProps = {
  id: ReactionId
  index: number
  rowLeft: number
  step: number
  cursorX: MotionValue<number>
  active: boolean
  onHover: (id: ReactionId | null) => void
  onPick: (id: ReactionId, el: HTMLElement) => void
  reduce: boolean
}

function DockMark({ id, index, rowLeft, step, cursorX, active, onHover, onPick, reduce }: DockMarkProps) {
  const def = REACTION_BY_ID[id]
  const center = rowLeft + index * step + MARK / 2

  const distance = useTransform(cursorX, (x: number) => Math.abs(x - center))
  const scaleRaw = useTransform(distance, [0, 52, 130], [1.36, 1.12, 1])
  const yRaw = useTransform(distance, [0, 52, 130], [-6, -2, 0])
  const scale = useSpring(scaleRaw, magnifySpring)
  const y = useSpring(yRaw, magnifySpring)

  return (
    <motion.div
      initial={{ scale: 0.22, x: -84, opacity: 0, rotate: -16 }}
      animate={{ scale: 1, x: 0, opacity: 1, rotate: 0 }}
      exit={{ scale: 0.3, x: -64, opacity: 0, transition: { duration: 0.14 } }}
      transition={reduce ? { duration: 0.12 } : { ...spring.bloom, delay: index * 0.026 }}
      style={{ width: MARK, height: MARK }}
    >
      <motion.button
        type="button"
        aria-label={`React with ${def.label}`}
        aria-pressed={active}
        onPointerEnter={() => onHover(id)}
        onPointerLeave={() => onHover(null)}
        onFocus={() => onHover(id)}
        onBlur={() => onHover(null)}
        onClick={(e) => onPick(id, e.currentTarget)}
        style={{ scale, y }}
        className="grid place-items-center rounded-full"
      >
        <span
          className="grid h-[30px] w-[30px] place-items-center rounded-full"
          style={{
            background: active ? toneDisc(def.tone) : 'transparent',
            transition: 'background 180ms ease',
          }}
        >
          <ReactionGlyph id={id} size={21} style={{ color: toneInk(def.tone) }} />
        </span>
      </motion.button>
    </motion.div>
  )
}
