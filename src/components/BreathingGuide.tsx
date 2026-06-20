import { useEffect, useState } from 'react'
import type { BreathingPattern, BreathingPhase } from '../types'

interface BreathingGuideProps {
  pattern: BreathingPattern
  active: boolean
}

const phaseLabels: Record<BreathingPhase, string> = {
  inhale: 'Breathe in',
  hold: 'Hold',
  exhale: 'Breathe out',
  holdAfter: 'Hold',
}

function getPhases(pattern: BreathingPattern): { phase: BreathingPhase; duration: number }[] {
  const phases: { phase: BreathingPhase; duration: number }[] = []
  if (pattern.inhale > 0) phases.push({ phase: 'inhale', duration: pattern.inhale })
  if (pattern.hold > 0) phases.push({ phase: 'hold', duration: pattern.hold })
  if (pattern.exhale > 0) phases.push({ phase: 'exhale', duration: pattern.exhale })
  if (pattern.holdAfter > 0) phases.push({ phase: 'holdAfter', duration: pattern.holdAfter })
  return phases
}

export function BreathingGuide({ pattern, active }: BreathingGuideProps) {
  const phases = getPhases(pattern)
  const [phaseIndex, setPhaseIndex] = useState(0)
  const [countdown, setCountdown] = useState(phases[0]?.duration ?? 4)
  const [scale, setScale] = useState(0.6)

  const currentPhase = phases[phaseIndex]?.phase ?? 'inhale'
  const currentDuration = phases[phaseIndex]?.duration ?? 4

  useEffect(() => {
    if (!active) {
      setPhaseIndex(0)
      setCountdown(phases[0]?.duration ?? 4)
      setScale(0.6)
      return
    }

    const interval = window.setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          setPhaseIndex((pi) => {
            const next = (pi + 1) % phases.length
            const nextDuration = phases[next]?.duration ?? 4
            setCountdown(nextDuration)
            const nextPhase = phases[next]?.phase ?? 'inhale'
            setScale(nextPhase === 'inhale' || nextPhase === 'hold' ? 1 : 0.6)
            return next
          })
          return phases[(phaseIndex + 1) % phases.length]?.duration ?? 4
        }
        return prev - 1
      })
    }, 1000)

    return () => clearInterval(interval)
  }, [active, phases, phaseIndex])

  useEffect(() => {
    if (currentPhase === 'inhale') {
      setScale(1)
    } else if (currentPhase === 'exhale') {
      setScale(0.6)
    }
  }, [currentPhase])

  return (
    <div className="flex flex-col items-center gap-6">
      <div className="relative flex items-center justify-center w-48 h-48">
        <div
          className="absolute rounded-full bg-zen-green/10 border border-zen-green/30 glow-active transition-transform duration-1000 ease-in-out"
          style={{
            width: `${scale * 100}%`,
            height: `${scale * 100}%`,
            transitionDuration: `${currentDuration}s`,
          }}
        />
        <div className="relative z-10 text-center">
          <p className="text-lg text-zen-green-light font-light">{phaseLabels[currentPhase]}</p>
          <p className="text-4xl font-light text-zen-cream mt-1">{countdown}</p>
        </div>
      </div>
    </div>
  )
}
