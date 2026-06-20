import { Link, useParams } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { getSessionById } from '../data/sessions'
import { getCategoryById } from '../data/categories'
import { MeditationPlayer } from '../components/MeditationPlayer'

export function SessionPage() {
  const { sessionId } = useParams<{ sessionId: string }>()
  const session = sessionId ? getSessionById(sessionId) : undefined
  const category = session ? getCategoryById(session.categoryId) : undefined

  if (!session) {
    return (
      <div className="text-center py-16">
        <p className="text-zen-muted">Session not found.</p>
        <Link to="/" className="text-zen-green hover:underline mt-4 inline-block">
          Return home
        </Link>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <Link
        to={`/category/${session.categoryId}`}
        className="inline-flex items-center gap-2 text-sm text-zen-muted hover:text-zen-green-light transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        {category?.name ?? 'Back'}
      </Link>

      <MeditationPlayer session={session} />
    </div>
  )
}
