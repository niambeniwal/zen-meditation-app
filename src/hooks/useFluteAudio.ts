import { useCallback, useEffect, useRef } from 'react'

const FLUTE_URL = '/audio/bamboo-flute-ambient.mp3'
const DEFAULT_VOLUME = 0.4
const FADE_STEP = 0.02
const FADE_INTERVAL = 50

export function useFluteAudio() {
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const fadeTimerRef = useRef<number | null>(null)
  const targetVolumeRef = useRef(DEFAULT_VOLUME)

  useEffect(() => {
    const audio = new Audio(FLUTE_URL)
    audio.loop = true
    audio.volume = 0
    audio.preload = 'auto'
    audioRef.current = audio

    return () => {
      if (fadeTimerRef.current) clearInterval(fadeTimerRef.current)
      audio.pause()
      audio.src = ''
    }
  }, [])

  const clearFade = useCallback(() => {
    if (fadeTimerRef.current) {
      clearInterval(fadeTimerRef.current)
      fadeTimerRef.current = null
    }
  }, [])

  const fadeTo = useCallback(
    (target: number, onComplete?: () => void) => {
      clearFade()
      const audio = audioRef.current
      if (!audio) return

      fadeTimerRef.current = window.setInterval(() => {
        const current = audio.volume
        const diff = target - current

        if (Math.abs(diff) < FADE_STEP) {
          audio.volume = target
          clearFade()
          onComplete?.()
          return
        }

        audio.volume = current + (diff > 0 ? FADE_STEP : -FADE_STEP)
      }, FADE_INTERVAL)
    },
    [clearFade],
  )

  const play = useCallback(async () => {
    const audio = audioRef.current
    if (!audio) return
    try {
      await audio.play()
    } catch {
      // Autoplay may be blocked until user interaction
    }
  }, [])

  const pause = useCallback(() => {
    audioRef.current?.pause()
  }, [])

  const fadeIn = useCallback(() => {
    play().then(() => fadeTo(targetVolumeRef.current))
  }, [play, fadeTo])

  const fadeOut = useCallback(
    (onComplete?: () => void) => {
      fadeTo(0, () => {
        pause()
        onComplete?.()
      })
    },
    [fadeTo, pause],
  )

  const setVolume = useCallback(
    (volume: number) => {
      const clamped = Math.max(0, Math.min(1, volume))
      targetVolumeRef.current = clamped
      clearFade()
      if (audioRef.current) {
        audioRef.current.volume = clamped
      }
    },
    [clearFade],
  )

  return { play, pause, fadeIn, fadeOut, setVolume }
}
