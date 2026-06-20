import { Volume2, VolumeX } from 'lucide-react'

interface VolumeControlsProps {
  fluteVolume: number
  voiceVolume: number
  muted: boolean
  onFluteChange: (v: number) => void
  onVoiceChange: (v: number) => void
  onMuteToggle: () => void
}

export function VolumeControls({
  fluteVolume,
  voiceVolume,
  muted,
  onFluteChange,
  onVoiceChange,
  onMuteToggle,
}: VolumeControlsProps) {
  return (
    <div className="space-y-4 w-full max-w-xs">
      <div className="flex items-center justify-between">
        <span className="text-sm text-zen-muted">Volume</span>
        <button
          onClick={onMuteToggle}
          className="p-2 rounded-full hover:bg-zen-green/10 transition-colors"
          aria-label={muted ? 'Unmute' : 'Mute'}
        >
          {muted ? (
            <VolumeX className="w-4 h-4 text-zen-muted" />
          ) : (
            <Volume2 className="w-4 h-4 text-zen-green" />
          )}
        </button>
      </div>

      <div className="space-y-1">
        <label className="text-xs text-zen-muted">Bamboo Flute</label>
        <input
          type="range"
          min={0}
          max={100}
          value={muted ? 0 : fluteVolume * 100}
          onChange={(e) => onFluteChange(Number(e.target.value) / 100)}
          className="w-full accent-zen-green"
          disabled={muted}
        />
      </div>

      <div className="space-y-1">
        <label className="text-xs text-zen-muted">Instructor Voice</label>
        <input
          type="range"
          min={0}
          max={100}
          value={muted ? 0 : voiceVolume * 100}
          onChange={(e) => onVoiceChange(Number(e.target.value) / 100)}
          className="w-full accent-zen-green"
          disabled={muted}
        />
      </div>
    </div>
  )
}
