import { Link } from 'react-router-dom'
import { Clock } from 'lucide-react'
import type { Session } from '../types'
import { getCategoryById } from '../data/categories'

interface SessionCardProps {
  session: Session
}

export function SessionCard({ session }: SessionCardProps) {
  const category = getCategoryById(session.categoryId)

  return (
    <Link
      to={`/session/${session.id}`}
      className="group block rounded-xl bg-zen-bg-card border border-zen-green/10 p-5 hover:border-zen-green/30 hover:bg-zen-bg-light transition-all duration-300"
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1">
          <h3 className="text-base font-medium text-zen-cream group-hover:text-zen-green-light transition-colors">
            {session.title}
          </h3>
          <p className="text-sm text-zen-muted mt-1 leading-relaxed">{session.description}</p>
        </div>
        <div
          className="flex items-center gap-1.5 shrink-0 px-3 py-1.5 rounded-full text-xs font-medium"
          style={{
            backgroundColor: `${category?.accentColor ?? '#6b9e7a'}15`,
            color: category?.accentColor ?? '#6b9e7a',
          }}
        >
          <Clock className="w-3 h-3" />
          {session.duration} min
        </div>
      </div>
    </Link>
  )
}
