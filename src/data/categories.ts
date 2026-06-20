import type { Category } from '../types'

export const categories: Category[] = [
  {
    id: 'breathing',
    name: 'Breathing',
    description: 'Guided breathwork to calm your nervous system and center your mind.',
    icon: 'Wind',
    accentColor: '#6b9e7a',
  },
  {
    id: 'relaxation',
    name: 'Relaxation',
    description: 'Gently release tension and drift into deep rest.',
    icon: 'Waves',
    accentColor: '#7eb8c9',
  },
  {
    id: 'focus',
    name: 'Focus',
    description: 'Sharpen attention and clear mental clutter.',
    icon: 'Target',
    accentColor: '#c9a87e',
  },
  {
    id: 'moods',
    name: 'Moods',
    description: 'Shift your emotional state with intention and care.',
    icon: 'Heart',
    accentColor: '#c97e9e',
  },
  {
    id: 'anxiety',
    name: 'Anxiety Relief',
    description: 'Ground yourself and ease anxious thoughts.',
    icon: 'Shield',
    accentColor: '#9e7ec9',
  },
  {
    id: 'sleep',
    name: 'Sleep',
    description: 'Wind down and prepare your body for restful sleep.',
    icon: 'Moon',
    accentColor: '#7e8ec9',
  },
  {
    id: 'mindfulness',
    name: 'Mindfulness',
    description: 'Practice present-moment awareness with gentle guidance.',
    icon: 'Eye',
    accentColor: '#7ec99e',
  },
  {
    id: 'gratitude',
    name: 'Gratitude',
    description: 'Cultivate appreciation, compassion, and inner warmth.',
    icon: 'Sparkles',
    accentColor: '#c9c47e',
  },
  {
    id: 'quick-reset',
    name: 'Quick Reset',
    description: 'Short sessions for a fast calm whenever you need it.',
    icon: 'Zap',
    accentColor: '#c97e7e',
  },
]

export function getCategoryById(id: string): Category | undefined {
  return categories.find((c) => c.id === id)
}
