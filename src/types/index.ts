export interface ScriptSegment {
  text: string
  pauseAfterMs: number
}

export interface BreathingPattern {
  inhale: number
  hold: number
  exhale: number
  holdAfter: number
}

export interface Category {
  id: string
  name: string
  description: string
  icon: string
  accentColor: string
}

export interface Session {
  id: string
  categoryId: string
  title: string
  description: string
  duration: number
  script: ScriptSegment[]
  breathingPattern?: BreathingPattern
  audioUrl?: string
  voiceRate?: number
}

export type PlayerStatus = 'idle' | 'playing' | 'paused' | 'completed'

export type BreathingPhase = 'inhale' | 'hold' | 'exhale' | 'holdAfter'
