import { Link, useParams } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { getCategoryById } from '../data/categories'
import { getSessionsByCategory } from '../data/sessions'
import { SessionCard } from '../components/SessionCard'

export function CategoryPage() {
  const { categoryId } = useParams<{ categoryId: string }>()
  const category = categoryId ? getCategoryById(categoryId) : undefined
  const sessions = categoryId ? getSessionsByCategory(categoryId) : []

  if (!category) {
    return (
      <div className="text-center py-16">
        <p className="text-zen-muted">Category not found.</p>
        <Link to="/" className="text-zen-green hover:underline mt-4 inline-block">
          Return home
        </Link>
      </div>
    )
  }

  return (
    <div className="space-y-8">
      <Link
        to="/"
        className="inline-flex items-center gap-2 text-sm text-zen-muted hover:text-zen-green-light transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        All categories
      </Link>

      <div className="space-y-2">
        <h1 className="text-3xl font-light text-zen-cream">{category.name}</h1>
        <p className="text-zen-muted leading-relaxed">{category.description}</p>
      </div>

      <div className="space-y-3">
        {sessions.map((session) => (
          <SessionCard key={session.id} session={session} />
        ))}
      </div>
    </div>
  )
}
