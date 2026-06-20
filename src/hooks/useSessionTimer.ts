import { useCallback, useEffect, useRef, useState } from 'react'
import type { PlayerStatus } from '../types'

export function useSessionTimer(durationMinutes: number) {
  const totalMs = durationMinutes * 60 * 1000
  const [elapsedMs, setElapsedMs] = useState(0)
  const [status, setStatus] = useState<PlayerStatus>('idle')
  const intervalRef = useRef<number | null>(null)
  const startTimeRef = useRef<number>(0)
  const pausedElapsedRef = useRef(0)

  const clearTimer = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current)
      intervalRef.current = null
    }
  }, [])

  const tick = useCallback(() => {
    const now = Date.now()
    const elapsed = pausedElapsedRef.current + (now - startTimeRef.current)
    if (elapsed >= totalMs) {
      setElapsedMs(totalMs)
      setStatus('completed')
      clearTimer()
      return
    }
    setElapsedMs(elapsed)
  }, [totalMs, clearTimer])

  const start = useCallback(() => {
    clearTimer()
    startTimeRef.current = Date.now()
    pausedElapsedRef.current = 0
    setElapsedMs(0)
    setStatus('playing')
    intervalRef.current = window.setInterval(tick, 200)
  }, [clearTimer, tick])

  const pause = useCallback(() => {
    if (status !== 'playing') return
    clearTimer()
    pausedElapsedRef.current = Date.now() - startTimeRef.current + pausedElapsedRef.current
    setElapsedMs(pausedElapsedRef.current)
    setStatus('paused')
  }, [status, clearTimer])

  const resume = useCallback(() => {
    if (status !== 'paused') return
    startTimeRef.current = Date.now()
    setStatus('playing')
    intervalRef.current = window.setInterval(tick, 200)
  }, [status, tick])

  const stop = useCallback(() => {
    clearTimer()
    setElapsedMs(0)
    pausedElapsedRef.current = 0
    setStatus('idle')
  }, [clearTimer])

  const complete = useCallback(() => {
    clearTimer()
    setElapsedMs(totalMs)
    setStatus('completed')
  }, [clearTimer, totalMs])

  useEffect(() => clearTimer, [clearTimer])

  const remainingMs = Math.max(0, totalMs - elapsedMs)
  const progress = totalMs > 0 ? elapsedMs / totalMs : 0

  const formatTime = (ms: number) => {
    const totalSec = Math.ceil(ms / 1000)
    const min = Math.floor(totalSec / 60)
    const sec = totalSec % 60
    return `${min}:${sec.toString().padStart(2, '0')}`
  }

  return {
    status,
    elapsedMs,
    remainingMs,
    progress,
    remainingLabel: formatTime(remainingMs),
    elapsedLabel: formatTime(elapsedMs),
    start,
    pause,
    resume,
    stop,
    complete,
  }
}
