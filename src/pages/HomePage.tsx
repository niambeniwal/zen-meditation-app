import { categories } from '../data/categories'
import { CategoryCard } from '../components/CategoryCard'

export function HomePage() {
  return (
    <div className="space-y-10">
      <section className="text-center py-8 space-y-4">
        <h1 className="text-4xl md:text-5xl font-light tracking-wide text-zen-cream">
          Find Your <span className="text-zen-green">Calm</span>
        </h1>
        <p className="text-zen-muted max-w-lg mx-auto leading-relaxed">
          Guided meditation with soothing bamboo flute ambience and a gentle instructor voice.
          Choose a path below to begin.
        </p>
      </section>

      <section>
        <h2 className="text-sm uppercase tracking-widest text-zen-muted mb-6">Categories</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {categories.map((category) => (
            <CategoryCard key={category.id} category={category} />
          ))}
        </div>
      </section>
    </div>
  )
}
