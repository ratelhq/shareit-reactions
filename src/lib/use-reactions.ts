import { useCallback, useMemo, useState } from 'react'
import { PEOPLE, VIEWER_ID, seedEntries, type Entry, type Person } from './data'
import { REACTIONS, type ReactionId } from './reactions'

export type Reactor = {
  person: Person
  reaction: ReactionId
  at: number
  index: number
}

export type ReactionStore = {
  entries: Entry[]
  total: number
  counts: Record<ReactionId, number>
  types: { id: ReactionId; count: number }[]
  leading: ReactionId | null
  viewerReaction: ReactionId | null
  reactors: Reactor[]
  pick: (id: ReactionId) => void
  remove: (personId: string) => void
  reset: (seed: string | null) => void
}

function emptyCounts(): Record<ReactionId, number> {
  return REACTIONS.reduce(
    (acc, r) => {
      acc[r.id] = 0
      return acc
    },
    {} as Record<ReactionId, number>,
  )
}

/**
 * The leading mark rule, one rule for every card:
 *   1. your own reaction, if you reacted;
 *   2. otherwise the reaction with the most reactors;
 *   3. ties go to the reaction that arrived first;
 *   4. no reactions -> null (the neutral mark).
 */
function leadingOf(entries: Entry[], viewerReaction: ReactionId | null): ReactionId | null {
  if (viewerReaction) return viewerReaction
  if (entries.length === 0) return null
  const stats = new Map<ReactionId, { count: number; first: number }>()
  for (const e of entries) {
    const s = stats.get(e.reaction)
    if (s) {
      s.count += 1
      s.first = Math.min(s.first, e.at)
    } else {
      stats.set(e.reaction, { count: 1, first: e.at })
    }
  }
  let best: ReactionId | null = null
  let bestStat = { count: -1, first: Number.POSITIVE_INFINITY }
  for (const [id, s] of stats) {
    if (s.count > bestStat.count || (s.count === bestStat.count && s.first < bestStat.first)) {
      best = id
      bestStat = s
    }
  }
  return best
}

export function useReactions(seed: string | null): ReactionStore {
  const [entries, setEntries] = useState<Entry[]>(() => seedEntries(seed, Date.now()))

  const pick = useCallback((id: ReactionId) => {
    setEntries((prev) => {
      const mine = prev.find((e) => e.personId === VIEWER_ID)
      if (mine && mine.reaction === id) return prev.filter((e) => e.personId !== VIEWER_ID)
      const rest = prev.filter((e) => e.personId !== VIEWER_ID)
      return [...rest, { personId: VIEWER_ID, reaction: id, at: Date.now() }]
    })
  }, [])

  const remove = useCallback((personId: string) => {
    setEntries((prev) => prev.filter((e) => e.personId !== personId))
  }, [])

  const reset = useCallback((nextSeed: string | null) => {
    setEntries(seedEntries(nextSeed, Date.now()))
  }, [])

  return useMemo(() => {
    const counts = emptyCounts()
    for (const e of entries) counts[e.reaction] += 1

    const types = REACTIONS.filter((r) => counts[r.id] > 0)
      .map((r) => ({ id: r.id, count: counts[r.id] }))
      .sort((a, b) => b.count - a.count)

    const sorted = [...entries].sort((a, b) => b.at - a.at)
    const reactors: Reactor[] = sorted.map((e, i) => ({
      person: PEOPLE[e.personId] ?? {
        id: e.personId,
        name: e.personId,
        role: 'Member',
        initials: e.personId.slice(0, 2).toUpperCase(),
        tone: 'ink',
      },
      reaction: e.reaction,
      at: e.at,
      index: i + 1,
    }))

    const viewerReaction = entries.find((e) => e.personId === VIEWER_ID)?.reaction ?? null

    return {
      entries,
      total: entries.length,
      counts,
      types,
      leading: leadingOf(entries, viewerReaction),
      viewerReaction,
      reactors,
      pick,
      remove,
      reset,
    }
  }, [entries, pick, remove, reset])
}
