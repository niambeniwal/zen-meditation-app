import { Link } from 'react-router-dom'
import { Leaf } from 'lucide-react'

interface LayoutProps {
  children: React.ReactNode
}

export function Layout({ children }: LayoutProps) {
  return (
    <div className="min-h-screen flex flex-col">
      <header className="sticky top-0 z-50 backdrop-blur-md bg-zen-bg/80 border-b border-zen-green/10">
        <div className="max-w-5xl mx-auto px-4 py-4 flex items-center gap-3">
          <Link to="/" className="flex items-center gap-2 group">
            <div className="p-2 rounded-full bg-zen-green/10 group-hover:bg-zen-green/20 transition-colors">
              <Leaf className="w-5 h-5 text-zen-green" />
            </div>
            <span className="text-xl font-light tracking-widest text-zen-cream">Zen</span>
          </Link>
        </div>
      </header>
      <main className="flex-1 max-w-5xl mx-auto w-full px-4 py-8">{children}</main>
    </div>
  )
}
