import { useCallback, useEffect, useRef, useState } from 'react'
import type { ScriptSegment } from '../types'

const DEFAULT_RATE = 0.85
const DEFAULT_PITCH = 0.95

function pickCalmVoice(): SpeechSynthesisVoice | null {
  const voices = window.speechSynthesis.getVoices()
  const preferred = voices.find(
    (v) =>
      v.lang.startsWith('en') &&
      (v.name.toLowerCase().includes('female') ||
        v.name.toLowerCase().includes('samantha') ||
        v.name.toLowerCase().includes('karen') ||
        v.name.toLowerCase().includes('victoria') ||
        v.name.toLowerCase().includes('zira')),
  )
  return preferred ?? voices.find((v) => v.lang.startsWith('en')) ?? null
}

function wait(ms: number, signal: AbortSignal): Promise<void> {
  return new Promise((resolve, reject) => {
    if (signal.aborted) {
      reject(new DOMException('Aborted', 'AbortError'))
      return
    }
    const timer = window.setTimeout(resolve, ms)
    signal.addEventListener(
      'abort',
      () => {
        clearTimeout(timer)
        reject(new DOMException('Aborted', 'AbortError'))
      },
      { once: true },
    )
  })
}

function speakSegment(
  text: string,
  rate: number,
  volume: number,
  signal: AbortSignal,
): Promise<void> {
  return new Promise((resolve, reject) => {
    if (signal.aborted || !window.speechSynthesis) {
      reject(new DOMException('Aborted', 'AbortError'))
      return
    }

    const utterance = new SpeechSynthesisUtterance(text)
    utterance.rate = rate
    utterance.pitch = DEFAULT_PITCH
    utterance.volume = Math.max(0, Math.min(1, volume))
    const voice = pickCalmVoice()
    if (voice) utterance.voice = voice

    utterance.onend = () => resolve()
    utterance.onerror = () => resolve()

    signal.addEventListener(
      'abort',
      () => {
        window.speechSynthesis.cancel()
        reject(new DOMException('Aborted', 'AbortError'))
      },
      { once: true },
    )

    window.speechSynthesis.speak(utterance)
  })
}

export function useVoiceGuide() {
  const [currentText, setCurrentText] = useState('')
  const [segmentIndex, setSegmentIndex] = useState(0)
  const [isSpeaking, setIsSpeaking] = useState(false)
  const abortRef = useRef<AbortController | null>(null)
  const pausedRef = useRef(false)
  const resumeIndexRef = useRef(0)
  const volumeRef = useRef(1)

  const setVolume = useCallback((volume: number) => {
    volumeRef.current = Math.max(0, Math.min(1, volume))
  }, [])

  useEffect(() => {
    const loadVoices = () => pickCalmVoice()
    window.speechSynthesis?.addEventListener('voiceschanged', loadVoices)
    loadVoices()
    return () => {
      window.speechSynthesis?.removeEventListener('voiceschanged', loadVoices)
    }
  }, [])

  const stop = useCallback(() => {
    abortRef.current?.abort()
    abortRef.current = null
    window.speechSynthesis?.cancel()
    setIsSpeaking(false)
    setCurrentText('')
    setSegmentIndex(0)
    pausedRef.current = false
    resumeIndexRef.current = 0
  }, [])

  const runScript = useCallback(
    async (script: ScriptSegment[], startIndex: number, rate: number) => {
      abortRef.current?.abort()
      const controller = new AbortController()
      abortRef.current = controller
      setIsSpeaking(true)

      try {
        for (let i = startIndex; i < script.length; i++) {
          if (controller.signal.aborted || pausedRef.current) break

          const segment = script[i]
          setSegmentIndex(i)
          setCurrentText(segment.text)

          const ttsAvailable = !!window.speechSynthesis
          if (ttsAvailable) {
            await speakSegment(segment.text, rate, volumeRef.current, controller.signal)
          }

          if (controller.signal.aborted || pausedRef.current) break
          resumeIndexRef.current = i + 1

          if (segment.pauseAfterMs > 0) {
            setCurrentText(segment.text)
            await wait(segment.pauseAfterMs, controller.signal)
          }
        }

        if (!controller.signal.aborted && !pausedRef.current) {
          setIsSpeaking(false)
          return true
        }
      } catch {
        // aborted or paused
      }

      setIsSpeaking(false)
      return false
    },
    [],
  )

  const start = useCallback(
    (script: ScriptSegment[], rate = DEFAULT_RATE) => {
      pausedRef.current = false
      resumeIndexRef.current = 0
      return runScript(script, 0, rate)
    },
    [runScript],
  )

  const pause = useCallback(() => {
    pausedRef.current = true
    abortRef.current?.abort()
    window.speechSynthesis?.cancel()
    setIsSpeaking(false)
  }, [])

  const resume = useCallback(
    (script: ScriptSegment[], rate = DEFAULT_RATE) => {
      pausedRef.current = false
      return runScript(script, resumeIndexRef.current, rate)
    },
    [runScript],
  )

  return {
    currentText,
    segmentIndex,
    isSpeaking,
    start,
    pause,
    resume,
    stop,
    setVolume,
  }
}
