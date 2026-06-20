import { useCallback, useEffect, useRef, useState } from 'react'
import { Play, Pause, Square, CheckCircle } from 'lucide-react'
import type { Session, PlayerStatus } from '../types'
import { useFluteAudio } from '../hooks/useFluteAudio'
import { useVoiceGuide } from '../hooks/useVoiceGuide'
import { useSessionTimer } from '../hooks/useSessionTimer'
import { BreathingGuide } from './BreathingGuide'
import { VolumeControls } from './VolumeControls'
import { ProgressRing } from './ProgressRing'

interface MeditationPlayerProps {
  session: Session
}

export function MeditationPlayer({ session }: MeditationPlayerProps) {
  const flute = useFluteAudio()
  const voice = useVoiceGuide()
  const timer = useSessionTimer(session.duration)
  const [fluteVolume, setFluteVolume] = useState(0.4)
  const [voiceVolume, setVoiceVolume] = useState(1)
  const [muted, setMuted] = useState(false)
  const [localStatus, setLocalStatus] = useState<PlayerStatus>('idle')
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const prevFluteVol = useRef(0.4)
  const prevVoiceVol = useRef(1)

  const voiceRate = session.voiceRate ?? 0.85
  const isActive = localStatus === 'playing' || localStatus === 'paused'

  useEffect(() => {
    if (session.audioUrl) {
      const audio = new Audio(session.audioUrl)
      audioRef.current = audio
      return () => {
        audio.pause()
        audio.src = ''
      }
    }
  }, [session.audioUrl])

  const applyFluteVolume = useCallback(
    (volume: number) => {
      setFluteVolume(volume)
      if (!muted) flute.setVolume(volume)
    },
    [flute, muted],
  )

  const applyVoiceVolume = useCallback(
    (volume: number) => {
      setVoiceVolume(volume)
      if (!muted) {
        voice.setVolume(volume)
        if (audioRef.current) audioRef.current.volume = volume
      }
    },
    [voice, muted],
  )

  const handleStart = useCallback(async () => {
    setLocalStatus('playing')
    timer.start()
    flute.fadeIn()

    if (session.audioUrl && audioRef.current) {
      audioRef.current.volume = muted ? 0 : voiceVolume
      try {
        await audioRef.current.play()
      } catch {
        // fallback to TTS
      }
    } else {
      const completed = await voice.start(session.script, voiceRate)
      if (completed) {
        timer.complete()
        setLocalStatus('completed')
        flute.fadeOut()
      }
    }
  }, [timer, flute, session, voice, voiceRate, muted, voiceVolume])

  const handlePause = useCallback(() => {
    setLocalStatus('paused')
    timer.pause()
    flute.pause()
    voice.pause()
    audioRef.current?.pause()
  }, [timer, flute, voice])

  const handleResume = useCallback(async () => {
    setLocalStatus('playing')
    timer.resume()
    flute.fadeIn()

    if (session.audioUrl && audioRef.current) {
      try {
        await audioRef.current.play()
      } catch {
        // ignore
      }
    } else {
      const completed = await voice.resume(session.script, voiceRate)
      if (completed) {
        timer.complete()
        setLocalStatus('completed')
        flute.fadeOut()
      }
    }
  }, [timer, flute, session, voice, voiceRate])

  const handleStop = useCallback(() => {
    setLocalStatus('idle')
    timer.stop()
    flute.fadeOut()
    voice.stop()
    if (audioRef.current) {
      audioRef.current.pause()
      audioRef.current.currentTime = 0
    }
  }, [timer, flute, voice])

  useEffect(() => {
    if (timer.status === 'completed' && localStatus === 'playing') {
      setLocalStatus('completed')
      flute.fadeOut()
      voice.stop()
    }
  }, [timer.status, localStatus, flute, voice])

  const handleMuteToggle = () => {
    if (muted) {
      setMuted(false)
      flute.setVolume(prevFluteVol.current)
      voice.setVolume(prevVoiceVol.current)
      if (audioRef.current) audioRef.current.volume = prevVoiceVol.current
    } else {
      prevFluteVol.current = fluteVolume
      prevVoiceVol.current = voiceVolume
      setMuted(true)
      flute.setVolume(0)
      voice.setVolume(0)
      if (audioRef.current) audioRef.current.volume = 0
    }
  }

  const status = localStatus

  return (
    <div className="flex flex-col items-center gap-8 py-4">
      <div className="text-center space-y-2">
        <h1 className="text-2xl font-light text-zen-cream">{session.title}</h1>
        <p className="text-sm text-zen-muted">{session.description}</p>
      </div>

      <div className="relative flex items-center justify-center">
        <ProgressRing progress={timer.progress} size={160} strokeWidth={5} />
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          {status === 'completed' ? (
            <CheckCircle className="w-8 h-8 text-zen-green mb-1" />
          ) : (
            <span className="text-2xl font-light text-zen-cream">{timer.remainingLabel}</span>
          )}
          <span className="text-xs text-zen-muted mt-1">
            {status === 'completed' ? 'Complete' : status === 'idle' ? 'Ready' : status}
          </span>
        </div>
      </div>

      {session.breathingPattern && isActive && (
        <BreathingGuide pattern={session.breathingPattern} active={status === 'playing'} />
      )}

      {isActive && voice.currentText && (
        <div className="max-w-md text-center px-4">
          <p className="text-base text-zen-green-light leading-relaxed italic animate-pulse">
            "{voice.currentText}"
          </p>
        </div>
      )}

      <div className="flex items-center gap-4">
        {status === 'idle' && (
          <button
            onClick={handleStart}
            className="flex items-center gap-2 px-8 py-3 rounded-full bg-zen-green text-zen-bg font-medium hover:bg-zen-green-light transition-colors"
          >
            <Play className="w-5 h-5" />
            Begin Session
          </button>
        )}

        {status === 'playing' && (
          <button
            onClick={handlePause}
            className="flex items-center gap-2 px-6 py-3 rounded-full bg-zen-bg-card border border-zen-green/30 text-zen-cream hover:bg-zen-bg-light transition-colors"
          >
            <Pause className="w-5 h-5" />
            Pause
          </button>
        )}

        {status === 'paused' && (
          <button
            onClick={handleResume}
            className="flex items-center gap-2 px-6 py-3 rounded-full bg-zen-green text-zen-bg font-medium hover:bg-zen-green-light transition-colors"
          >
            <Play className="w-5 h-5" />
            Resume
          </button>
        )}

        {status === 'completed' && (
          <button
            onClick={handleStart}
            className="flex items-center gap-2 px-6 py-3 rounded-full bg-zen-green text-zen-bg font-medium hover:bg-zen-green-light transition-colors"
          >
            <Play className="w-5 h-5" />
            Again
          </button>
        )}

        {isActive && (
          <button
            onClick={handleStop}
            className="flex items-center gap-2 px-4 py-3 rounded-full bg-zen-bg-card border border-zen-green/10 text-zen-muted hover:text-zen-cream hover:border-zen-green/30 transition-colors"
          >
            <Square className="w-4 h-4" />
            Stop
          </button>
        )}
      </div>

      <VolumeControls
        fluteVolume={fluteVolume}
        voiceVolume={voiceVolume}
        muted={muted}
        onFluteChange={applyFluteVolume}
        onVoiceChange={applyVoiceVolume}
        onMuteToggle={handleMuteToggle}
      />
    </div>
  )
}
