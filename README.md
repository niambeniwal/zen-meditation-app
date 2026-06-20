# Zen — Meditation App

A calming guided meditation web app with bamboo flute ambient music, instructor voice guidance, and nine meditation categories.

## Features

- **Bamboo flute ambience** — looping background audio during every session
- **Instructor voice** — browser-based text-to-speech reads guided scripts with calm pacing
- **Breathing exercises** — animated breathing circle synced to inhale/hold/exhale phases
- **9 categories** — Breathing, Relaxation, Focus, Moods, Anxiety Relief, Sleep, Mindfulness, Gratitude, Quick Reset
- **27 guided sessions** — 3 sessions per category, ranging from 2 to 12 minutes
- **Volume controls** — independent sliders for flute and voice, plus master mute

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for production

```bash
npm run build
npm run preview
```

## Categories

| Category | Sessions |
|----------|----------|
| Breathing | Box Breathing, 4-7-8 Breath, Belly Breathing |
| Relaxation | Body Melt, Progressive Relaxation, Forest Walk |
| Focus | Single-Point Focus, Clear the Mind, Pre-Task Centering |
| Moods | Calm & Steady, Gentle Uplift, Release & Renew |
| Anxiety Relief | 5-4-3-2-1 Grounding, Worry Release, Safe Harbor |
| Sleep | Wind Down, Sleep Body Scan, Letting Go |
| Mindfulness | Present Moment, Sound Awareness, Open Awareness |
| Gratitude | Daily Gratitude, Self-Compassion, Loving-Kindness |
| Quick Reset | 2-Min Breath, 3-Min Desk Reset, 5-Min Calm |

## Audio Notes

- **Bamboo flute**: A generated ambient loop is bundled at `public/audio/bamboo-flute-ambient.mp3`. Replace this file with your own royalty-free bamboo flute track for a richer experience.
- **Instructor voice**: Uses the browser Web Speech API (`SpeechSynthesisUtterance`). Voice quality and accent vary by operating system and browser. On-screen subtitles display the current instruction as a fallback.
- **Pre-recorded voice**: Sessions support an optional `audioUrl` field for swapping TTS with MP3 narration.

## Tech Stack

- React 19 + TypeScript + Vite
- Tailwind CSS 4
- React Router 7
- Lucide React icons

## License

MIT
