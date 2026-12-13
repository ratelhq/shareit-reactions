import { AnimatePresence, motion } from 'framer-motion'
import { spring } from '../lib/springs'

/** The count, rolling on a spring whenever it changes. */
export function CountRoll({ total }: { total: number }) {
  return (
    <span className="flex items-baseline gap-1 text-[12.5px]" style={{ color: 'var(--muted)' }}>
      <span className="relative inline-flex h-[16px] min-w-[1ch] items-center overflow-hidden tnum">
        <AnimatePresence initial={false} mode="popLayout">
          <motion.span
            key={total}
            initial={{ y: 13, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -13, opacity: 0 }}
            transition={spring.settle}
            className="block"
          >
            {total}
          </motion.span>
        </AnimatePresence>
      </span>
      <span>{total === 1 ? 'reaction' : 'reactions'}</span>
    </span>
  )
}
