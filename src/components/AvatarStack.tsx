import { AnimatePresence, motion } from 'framer-motion'
import { toneDisc, toneInk } from '../lib/reactions'
import { spring } from '../lib/springs'
import type { Reactor } from '../lib/use-reactions'

type Props = {
  reactors: Reactor[]
  max?: number
  size?: number
}

/** Who reacted, on the pill itself. Same cluster on desktop and on phone. */
export function AvatarStack({ reactors, max = 3, size = 28 }: Props) {
  const shown = reactors.slice(0, max)
  const extra = reactors.length - shown.length

  return (
    <span className="flex items-center gap-[3px]">
      <AnimatePresence initial={false} mode="popLayout">
        {shown.map((r) => (
          <motion.span
            key={r.person.id}
            layout
            initial={{ scale: 0.35, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.35, opacity: 0 }}
            transition={spring.settle}
            className="relative grid shrink-0 place-items-center rounded-full font-semibold"
            style={{
              width: size,
              height: size,
              background: toneDisc(r.person.tone),
              color: toneInk(r.person.tone),
              fontSize: size * 0.355,
              boxShadow: '0 0 0 1px var(--hairline)',
            }}
          >
            {r.person.initials}
          </motion.span>
        ))}
      </AnimatePresence>
      {extra > 0 && (
        <motion.span
          layout
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={spring.settle}
          className="tnum grid shrink-0 place-items-center rounded-full text-[10px] font-semibold"
          style={{
            width: size,
            height: size,
            background: 'var(--surface-2)',
            color: 'var(--muted)',
            boxShadow: '0 0 0 1px var(--hairline)',
          }}
        >
          +{extra}
        </motion.span>
      )}
    </span>
  )
}
