import { useMemo } from 'react'
import { ShareCard } from './components/ShareCard'
import { useReactions } from './lib/use-reactions'

export default function App() {
  const seed = useMemo(() => new URLSearchParams(window.location.search).get('seed'), [])
  const store = useReactions(seed)

  return (
    <main className="grid min-h-[100dvh] w-full place-items-center px-4 py-8">
      <div className="w-full max-w-[352px] sm:max-w-[380px]">
        <ShareCard store={store} />
      </div>
    </main>
  )
}
