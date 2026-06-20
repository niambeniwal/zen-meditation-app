import { Link } from 'react-router-dom'
import {
  Wind,
  Waves,
  Target,
  Heart,
  Shield,
  Moon,
  Eye,
  Sparkles,
  Zap,
} from 'lucide-react'
import type { Category } from '../types'
import { getSessionCountByCategory } from '../data/sessions'

const iconMap: Record<string, React.ComponentType<{ className?: string; style?: React.CSSProperties }>> = {
  Wind,
  Waves,
  Target,
  Heart,
  Shield,
  Moon,
  Eye,
  Sparkles,
  Zap,
}

interface CategoryCardProps {
  category: Category
}

export function CategoryCard({ category }: CategoryCardProps) {
  const Icon = iconMap[category.icon] ?? Wind
  const count = getSessionCountByCategory(category.id)

  return (
    <Link
      to={`/category/${category.id}`}
      className="group block rounded-2xl bg-zen-bg-card border border-zen-green/10 p-6 hover:border-zen-green/30 hover:bg-zen-bg-light transition-all duration-300 hover:shadow-lg hover:shadow-zen-green/5"
    >
      <div
        className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-transform group-hover:scale-110"
        style={{ backgroundColor: `${category.accentColor}20` }}
      >
        <Icon className="w-6 h-6" style={{ color: category.accentColor }} />
      </div>
      <h3 className="text-lg font-medium text-zen-cream mb-1">{category.name}</h3>
      <p className="text-sm text-zen-muted leading-relaxed mb-3">{category.description}</p>
      <span className="text-xs text-zen-green-light">
        {count} session{count !== 1 ? 's' : ''}
      </span>
    </Link>
  )
}
