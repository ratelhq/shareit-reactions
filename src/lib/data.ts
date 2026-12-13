import type { ReactionId, Tone } from './reactions'

export type Person = {
  id: string
  name: string
  role: string
  initials: string
  tone: Tone
}

export type Entry = {
  personId: string
  reaction: ReactionId
  at: number
}

export const VIEWER_ID = 'you'

export const PEOPLE: Record<string, Person> = {
  you: { id: 'you', name: 'You', role: 'Member', initials: 'YO', tone: 'blue' },
  leila: { id: 'leila', name: 'Leila Amrani', role: 'Member', initials: 'LA', tone: 'rose' },
  youssef: { id: 'youssef', name: 'Youssef Benali', role: 'Member', initials: 'YB', tone: 'olive' },
  amine: { id: 'amine', name: 'Amine Cherkaoui', role: 'Admin', initials: 'AC', tone: 'blue' },
  sara: { id: 'sara', name: 'Sara Ouazzani', role: 'Member', initials: 'SO', tone: 'rose' },
}

const MIN = 60_000
const HOUR = 60 * MIN
const DAY = 24 * HOUR

/**
 * Demo seeds. `?seed=empty|one|two|three|picked` sets the starting reactions so the
 * empty state and the multi-reaction states can be reached on a phone without dev tools.
 */
export function seedEntries(seed: string | null, now: number): Entry[] {
  switch (seed) {
    case 'empty':
      return []
    case 'one':
      return [{ personId: 'leila', reaction: 'love', at: now - 11 * MIN }]
    case 'three':
      return [
        { personId: 'leila', reaction: 'love', at: now - 11 * MIN },
        { personId: 'youssef', reaction: 'fire', at: now - 3 * HOUR },
        { personId: 'amine', reaction: 'haha', at: now - DAY - 2 * HOUR },
      ]
    case 'picked':
      return [
        { personId: 'leila', reaction: 'love', at: now - 11 * MIN },
        { personId: 'you', reaction: 'boost', at: now - 30_000 },
      ]
    case 'two':
    default:
      return [
        { personId: 'leila', reaction: 'love', at: now - 11 * MIN },
        { personId: 'youssef', reaction: 'fire', at: now - 3 * HOUR },
      ]
  }
}
