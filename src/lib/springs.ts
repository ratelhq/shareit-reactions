import type { SpringOptions, Transition } from 'framer-motion'

/** Spring presets. Every moving part in the reaction control uses one of these. */
export const spring = {
  /** the pill growing into the dock, and back */
  dock: { type: 'spring', stiffness: 430, damping: 33, mass: 0.9 } as Transition,
  /** the seven marks blooming out of the leading circle */
  bloom: { type: 'spring', stiffness: 560, damping: 24, mass: 0.6 } as Transition,
  /** the picked mark flying into the leading circle */
  pick: { type: 'spring', stiffness: 340, damping: 21, mass: 0.7 } as Transition,
  /** counts, avatars, small settles */
  settle: { type: 'spring', stiffness: 520, damping: 34, mass: 0.8 } as Transition,
  /** who-reacted dialog */
  panel: { type: 'spring', stiffness: 340, damping: 30, mass: 0.9 } as Transition,
  /** who-reacted sheet on phone */
  sheet: { type: 'spring', stiffness: 380, damping: 34, mass: 1 } as Transition,
  /** cursor magnification of a single mark */
  magnify: { type: 'spring', stiffness: 620, damping: 26, mass: 0.5 } as Transition,
} as const

/** Same physics, in the shape useSpring wants. */
export const magnifySpring: SpringOptions = { stiffness: 620, damping: 26, mass: 0.5 }
