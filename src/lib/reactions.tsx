import { Flame, Hand, Heart, Rocket, Smile, ThumbsDown, ThumbsUp } from 'lucide-react'
import type { CSSProperties } from 'react'

export type ReactionId = 'like' | 'love' | 'fire' | 'boost' | 'haha' | 'bravo' | 'nope'
export type Tone = 'blue' | 'rose' | 'olive' | 'ink'

export type ReactionDef = {
  id: ReactionId
  label: string
  tone: Tone
}

/** The seven reactions, in dock order. Shape carries the meaning; colour only tints on use. */
export const REACTIONS: ReactionDef[] = [
  { id: 'like', label: 'Like', tone: 'blue' },
  { id: 'love', label: 'Love', tone: 'rose' },
  { id: 'fire', label: 'Fire', tone: 'rose' },
  { id: 'boost', label: 'Boost', tone: 'blue' },
  { id: 'haha', label: 'Haha', tone: 'olive' },
  { id: 'bravo', label: 'Bravo', tone: 'olive' },
  { id: 'nope', label: 'Nope', tone: 'ink' },
]

export const REACTION_BY_ID = REACTIONS.reduce<Record<ReactionId, ReactionDef>>(
  (acc, r) => {
    acc[r.id] = r
    return acc
  },
  {} as Record<ReactionId, ReactionDef>,
)

export function toneInk(tone: Tone): string {
  if (tone === 'ink') return 'var(--ink)'
  return `var(--${tone}-ink)`
}

export function toneDisc(tone: Tone): string {
  if (tone === 'ink') return 'var(--surface-2)'
  return `var(--${tone}-soft)`
}

export function toneSolid(tone: Tone): string {
  if (tone === 'ink') return 'var(--muted)'
  return `var(--${tone}-fill)`
}

type GlyphProps = {
  id: ReactionId
  size?: number
  strokeWidth?: number
  style?: CSSProperties
  className?: string
}

export function ReactionGlyph({ id, size = 22, strokeWidth = 1.75, style, className }: GlyphProps) {
  const common = {
    size,
    strokeWidth,
    absoluteStrokeWidth: true,
    style,
    className,
    'aria-hidden': true,
  } as const

  switch (id) {
    case 'like':
      return <ThumbsUp {...common} />
    case 'love':
      return <Heart {...common} />
    case 'fire':
      return <Flame {...common} />
    case 'boost':
      return <Rocket {...common} />
    case 'haha':
      return <Smile {...common} />
    case 'nope':
      return <ThumbsDown {...common} />
    case 'bravo':
      // two hands meeting: a clap, built from one hand mirrored
      return (
        <span
          className={className}
          style={{ position: 'relative', display: 'inline-block', width: size, height: size, ...style }}
          aria-hidden
        >
          <Hand
            size={size * 0.82}
            strokeWidth={strokeWidth}
            absoluteStrokeWidth
            style={{ position: 'absolute', left: -size * 0.02, top: size * 0.12, transform: 'rotate(-18deg)' }}
          />
          <Hand
            size={size * 0.82}
            strokeWidth={strokeWidth}
            absoluteStrokeWidth
            style={{ position: 'absolute', right: -size * 0.02, top: size * 0.12, transform: 'rotate(18deg) scaleX(-1)' }}
          />
        </span>
      )
  }
}
