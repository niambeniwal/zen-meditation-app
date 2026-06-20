import type { ScriptSegment } from '../types'

function seg(text: string, pauseAfterMs = 4000): ScriptSegment {
  return { text, pauseAfterMs }
}

function intro(title: string): ScriptSegment[] {
  return [
    seg(`Welcome to ${title}. Find a comfortable position, and gently close your eyes if that feels right.`),
    seg('Allow your shoulders to drop, unclench your jaw, and soften your gaze inward.'),
    seg('There is nothing you need to do right now. Simply be here, with your breath.'),
  ]
}

function outro(): ScriptSegment[] {
  return [
    seg('Slowly begin to deepen your breath, wiggling your fingers and toes.'),
    seg('When you are ready, gently open your eyes and return to your day with calm and clarity.'),
    seg('Thank you for taking this time for yourself. Namaste.'),
  ]
}

function buildScript(
  title: string,
  middle: ScriptSegment[],
  options?: { slowOutro?: boolean },
): ScriptSegment[] {
  const closing = options?.slowOutro
    ? outro().map((s) => ({ ...s, pauseAfterMs: s.pauseAfterMs + 2000 }))
    : outro()
  return [...intro(title), ...middle, ...closing]
}

export const sessions = [
  // ── Breathing ──
  {
    id: 'box-breathing',
    categoryId: 'breathing',
    title: 'Box Breathing',
    description: 'Calm your nervous system with equal four-count breaths.',
    duration: 5,
    breathingPattern: { inhale: 4, hold: 4, exhale: 4, holdAfter: 4 },
    script: buildScript('Box Breathing', [
      seg('We will breathe in for four counts, hold for four, exhale for four, and hold again.'),
      seg('Breathe in slowly through your nose. One. Two. Three. Four.'),
      seg('Hold gently. One. Two. Three. Four.'),
      seg('Exhale smoothly through your mouth. One. Two. Three. Four.'),
      seg('Hold empty. One. Two. Three. Four.'),
      seg('Continue this rhythm at your own pace. Let each breath soften you a little more.'),
      seg('Notice how your body responds. With each cycle, tension melts away.'),
      seg('Stay with the box. In for four. Hold. Out for four. Hold.'),
    ]),
  },
  {
    id: 'four-seven-eight',
    categoryId: 'breathing',
    title: '4-7-8 Breath',
    description: 'A powerful technique to reduce stress and promote sleep.',
    duration: 5,
    breathingPattern: { inhale: 4, hold: 7, exhale: 8, holdAfter: 0 },
    script: buildScript('4-7-8 Breathing', [
      seg('Place the tip of your tongue behind your upper front teeth.'),
      seg('Exhale completely through your mouth with a soft whoosh sound.'),
      seg('Inhale quietly through your nose for four counts.'),
      seg('Hold your breath for seven counts.'),
      seg('Exhale completely through your mouth for eight counts.'),
      seg('This is one cycle. Repeat three more times at your own pace.'),
      seg('Feel the wave of calm washing over you with each long exhale.'),
    ]),
  },
  {
    id: 'belly-breathing',
    categoryId: 'breathing',
    title: 'Belly Breathing',
    description: 'Deep diaphragmatic breathing to activate your rest response.',
    duration: 5,
    breathingPattern: { inhale: 5, hold: 2, exhale: 6, holdAfter: 0 },
    script: buildScript('Belly Breathing', [
      seg('Place one hand on your chest and one on your belly.'),
      seg('Breathe in deeply through your nose, letting your belly rise like a balloon.'),
      seg('Your chest should remain relatively still. The belly hand moves, not the chest hand.'),
      seg('Exhale slowly, feeling your belly fall back toward your spine.'),
      seg('With each breath, imagine drawing in calm and releasing tension.'),
      seg('Continue breathing deeply into your belly. Slow and steady.'),
    ]),
  },

  // ── Relaxation ──
  {
    id: 'body-melt',
    categoryId: 'relaxation',
    title: 'Body Melt',
    description: 'Visualize tension dissolving from head to toe.',
    duration: 8,
    script: buildScript('Body Melt', [
      seg('Bring your awareness to the top of your head. Feel any tension there.'),
      seg('Imagine warm golden light pouring down from your crown, melting tension away.'),
      seg('The light flows over your forehead, your eyes, your cheeks, softening everything it touches.'),
      seg('It moves down your neck and shoulders, heavy and warm, releasing all holding.'),
      seg('Your arms grow heavy and relaxed. Your hands open and rest.'),
      seg('The warmth flows through your chest, your belly, your lower back.'),
      seg('Your hips, thighs, knees, calves, and feet all soften and release.'),
      seg('You are completely melted into stillness. Rest here.'),
    ]),
  },
  {
    id: 'progressive-relaxation',
    categoryId: 'relaxation',
    title: 'Progressive Relaxation',
    description: 'Systematically tense and release each muscle group.',
    duration: 10,
    script: buildScript('Progressive Relaxation', [
      seg('We will gently tense and release each muscle group in your body.'),
      seg('Make fists with your hands. Squeeze tightly for five seconds. Now release.'),
      seg('Feel the difference between tension and relaxation in your hands.'),
      seg('Raise your shoulders up to your ears. Hold. Now let them drop completely.'),
      seg('Scrunch your face muscles tight. Hold. Now release and feel your face soften.'),
      seg('Tighten your stomach muscles. Hold. Now release and breathe freely.'),
      seg('Squeeze your thighs and calves. Hold. Now release completely.'),
      seg('Your entire body is now deeply relaxed. Rest in this peaceful state.'),
    ]),
  },
  {
    id: 'forest-walk',
    categoryId: 'relaxation',
    title: 'Forest Walk',
    description: 'A peaceful visualization through an ancient forest.',
    duration: 10,
    script: buildScript('Forest Walk', [
      seg('Imagine yourself standing at the edge of a beautiful ancient forest.'),
      seg('Sunlight filters through the canopy in golden shafts of light.'),
      seg('You begin walking slowly along a soft moss-covered path.'),
      seg('Birdsong surrounds you. The air is cool and fresh, smelling of pine and earth.'),
      seg('You pass a gentle stream, its water sparkling and singing as it flows.'),
      seg('You find a clearing with a fallen log and sit down to rest.'),
      seg('Everything is perfectly still. You are safe, held by the forest.'),
      seg('Rest here as long as you need. The forest holds you in peace.'),
    ]),
  },

  // ── Focus ──
  {
    id: 'single-point-focus',
    categoryId: 'focus',
    title: 'Single-Point Focus',
    description: 'Train attention by anchoring to one point of awareness.',
    duration: 7,
    script: buildScript('Single-Point Focus', [
      seg('Choose a single point of focus. It may be your breath, a word, or a sensation.'),
      seg('Rest your attention gently on this point, like placing a feather on water.'),
      seg('When your mind wanders, and it will, simply notice and return without judgment.'),
      seg('Each return strengthens your focus, like a muscle growing stronger.'),
      seg('There is no failure here. Wandering is part of the practice.'),
      seg('Return again and again to your anchor point. Steady and patient.'),
    ]),
  },
  {
    id: 'clear-the-mind',
    categoryId: 'focus',
    title: 'Clear the Mind',
    description: 'Sweep away mental clutter and find clarity.',
    duration: 7,
    script: buildScript('Clear the Mind', [
      seg('Imagine your mind as a clear blue sky. Thoughts are clouds passing through.'),
      seg('You do not need to push the clouds away. Simply watch them drift by.'),
      seg('Some clouds are dark and heavy. Acknowledge them, and let them pass.'),
      seg('With each exhale, the sky becomes a little clearer.'),
      seg('Rest in the open spaciousness between thoughts.'),
      seg('This clear sky is always available to you. It is your natural state.'),
    ]),
  },
  {
    id: 'pre-task-centering',
    categoryId: 'focus',
    title: 'Pre-Task Centering',
    description: 'Center yourself before important work or decisions.',
    duration: 5,
    script: buildScript('Pre-Task Centering', [
      seg('Take three deep breaths to arrive fully in this moment.'),
      seg('Set aside everything that came before and everything that comes after.'),
      seg('Ask yourself: what is the one thing that matters most right now?'),
      seg('Hold that intention gently in your awareness.'),
      seg('Feel your energy gathering, focused and ready.'),
      seg('You are centered. You are capable. Begin when you are ready.'),
    ]),
  },

  // ── Moods ──
  {
    id: 'calm-steady',
    categoryId: 'moods',
    title: 'Calm & Steady',
    description: 'Find your center and cultivate inner stability.',
    duration: 7,
    script: buildScript('Calm and Steady', [
      seg('Imagine yourself as a mountain. Vast, ancient, and unmoved.'),
      seg('Storms may come and go around you, but your core remains steady.'),
      seg('Breathe with the depth and patience of the mountain.'),
      seg('Feel your roots extending deep into the earth, anchoring you.'),
      seg('You are steady. You are calm. You are unshakeable.'),
    ]),
  },
  {
    id: 'gentle-uplift',
    categoryId: 'moods',
    title: 'Gentle Uplift',
    description: 'Lift your spirits with warmth and gentle optimism.',
    duration: 7,
    script: buildScript('Gentle Uplift', [
      seg('Bring to mind something small that brought you joy recently.'),
      seg('It may be as simple as sunlight, a kind word, or a warm drink.'),
      seg('Let that warmth spread from your chest outward, like ripples in water.'),
      seg('Smile softly, even if you do not feel like it. Your body remembers joy.'),
      seg('You deserve moments of lightness. Allow yourself to feel uplifted.'),
    ]),
  },
  {
    id: 'release-renew',
    categoryId: 'moods',
    title: 'Release & Renew',
    description: 'Let go of heavy emotions and make space for renewal.',
    duration: 8,
    script: buildScript('Release and Renew', [
      seg('Acknowledge whatever you are feeling right now. All emotions are welcome here.'),
      seg('On your next exhale, imagine breathing out the weight you have been carrying.'),
      seg('With each breath out, you release a little more. With each breath in, you receive fresh energy.'),
      seg('You are not your emotions. You are the sky that holds them.'),
      seg('Feel the space opening within you. Room to breathe. Room to begin again.'),
    ]),
  },

  // ── Anxiety Relief ──
  {
    id: 'grounding-54321',
    categoryId: 'anxiety',
    title: '5-4-3-2-1 Grounding',
    description: 'Use your senses to anchor yourself in the present moment.',
    duration: 5,
    script: buildScript('5-4-3-2-1 Grounding', [
      seg('This exercise uses your five senses to bring you back to the present.'),
      seg('Notice five things you can see around you. Name them silently.'),
      seg('Notice four things you can touch. Feel their texture.'),
      seg('Notice three things you can hear. Near and far.'),
      seg('Notice two things you can smell. Or two scents you enjoy.'),
      seg('Notice one thing you can taste. Or simply notice the taste in your mouth.'),
      seg('You are here. You are safe. You are grounded in this moment.'),
    ]),
  },
  {
    id: 'worry-release',
    categoryId: 'anxiety',
    title: 'Worry Release',
    description: 'Acknowledge worries and gently set them aside.',
    duration: 7,
    script: buildScript('Worry Release', [
      seg('Notice if there are worries circling in your mind. Do not fight them.'),
      seg('Imagine each worry as a leaf floating on a stream.'),
      seg('Place each worry on a leaf and watch it float downstream, away from you.'),
      seg('You do not need to solve everything right now. The stream carries worries gently away.'),
      seg('Your mind becomes clearer, lighter, with each leaf that passes.'),
      seg('What remains is this moment. And in this moment, you are okay.'),
    ]),
  },
  {
    id: 'safe-harbor',
    categoryId: 'anxiety',
    title: 'Safe Harbor',
    description: 'Visualize a safe place where you are completely protected.',
    duration: 8,
    script: buildScript('Safe Harbor', [
      seg('Imagine a place where you feel completely safe and at peace.'),
      seg('It may be real or imagined. A room, a beach, a meadow, anywhere that feels like home.'),
      seg('Notice the details. The colors, the sounds, the feeling of being there.'),
      seg('You are protected here. Nothing can harm you in this place.'),
      seg('Breathe in the safety. Let it fill every cell of your body.'),
      seg('You can return to this harbor whenever you need. It is always here for you.'),
    ]),
  },

  // ── Sleep ──
  {
    id: 'wind-down',
    categoryId: 'sleep',
    title: 'Wind Down',
    description: 'Transition from the day into restful sleep.',
    duration: 10,
    voiceRate: 0.75,
    script: buildScript('Wind Down', [
      seg('The day is complete. There is nothing left to do tonight.', 5000),
      seg('Let your body grow heavy in the bed or chair.', 5000),
      seg('Release the events of the day one by one, like letting go of balloons.', 5000),
      seg('Your breathing slows naturally, like the tide going out.', 5000),
      seg('Your eyelids are heavy. Your muscles are soft.', 5000),
      seg('Drift now toward sleep, carried by the gentle rhythm of your breath.', 6000),
    ], { slowOutro: true }),
  },
  {
    id: 'sleep-body-scan',
    categoryId: 'sleep',
    title: 'Sleep Body Scan',
    description: 'A slow body scan designed to guide you into sleep.',
    duration: 12,
    voiceRate: 0.75,
    script: buildScript('Sleep Body Scan', [
      seg('We will scan through your body, releasing each part into sleep.', 5000),
      seg('Your toes relax completely. Then your feet. Your ankles soften.', 5000),
      seg('Your calves release. Your knees. Your thighs grow heavy.', 5000),
      seg('Your hips sink deeper. Your lower back melts into the surface beneath you.', 5000),
      seg('Your belly rises and falls gently. Your chest is open and soft.', 5000),
      seg('Your shoulders drop. Your arms are heavy. Your hands are still.', 5000),
      seg('Your neck releases. Your jaw unclenches. Your face is peaceful.', 5000),
      seg('Your whole body is ready for sleep. Let go now.', 6000),
    ], { slowOutro: true }),
  },
  {
    id: 'letting-go',
    categoryId: 'sleep',
    title: 'Letting Go',
    description: 'Release the day and surrender to rest.',
    duration: 8,
    voiceRate: 0.75,
    script: buildScript('Letting Go', [
      seg('Repeat silently: I let go. I let go. I let go.', 5000),
      seg('Whatever happened today, it is finished now.', 5000),
      seg('Whatever tomorrow holds, it can wait until tomorrow.', 5000),
      seg('Right now, there is only rest. Only peace. Only this breath.', 5000),
      seg('Surrender to sleep like a leaf falling gently to the ground.', 6000),
    ], { slowOutro: true }),
  },

  // ── Mindfulness ──
  {
    id: 'present-moment',
    categoryId: 'mindfulness',
    title: 'Present Moment',
    description: 'Anchor yourself fully in the here and now.',
    duration: 7,
    script: buildScript('Present Moment', [
      seg('The present moment is the only moment that truly exists.'),
      seg('Notice what is happening right now. Not yesterday. Not tomorrow. Now.'),
      seg('Feel the sensation of your breath entering and leaving your body.'),
      seg('Notice sounds without labeling them. Just hear.'),
      seg('This moment is complete as it is. You need nothing else.'),
    ]),
  },
  {
    id: 'sound-awareness',
    categoryId: 'mindfulness',
    title: 'Sound Awareness',
    description: 'Practice open listening to all sounds around you.',
    duration: 7,
    script: buildScript('Sound Awareness', [
      seg('Close your eyes and expand your hearing in all directions.'),
      seg('Notice the nearest sounds. Perhaps your breath, or the hum of a room.'),
      seg('Now notice sounds further away. Traffic, birds, voices in the distance.'),
      seg('Do not prefer one sound over another. Simply receive them all equally.'),
      seg('You are the listening. Vast, open, and aware.'),
    ]),
  },
  {
    id: 'open-awareness',
    categoryId: 'mindfulness',
    title: 'Open Awareness',
    description: 'Rest in choiceless awareness without focusing on anything specific.',
    duration: 10,
    script: buildScript('Open Awareness', [
      seg('Instead of focusing on one thing, open your awareness to everything at once.'),
      seg('Thoughts, sensations, sounds, all arising and passing in the field of awareness.'),
      seg('You are not trying to change anything. Simply witnessing.'),
      seg('Rest as the awareness itself, not the content of awareness.'),
      seg('Spacious. Still. Present. This is open awareness.'),
    ]),
  },

  // ── Gratitude ──
  {
    id: 'daily-gratitude',
    categoryId: 'gratitude',
    title: 'Daily Gratitude',
    description: 'Reflect on what you appreciate in your life today.',
    duration: 5,
    script: buildScript('Daily Gratitude', [
      seg('Bring to mind three things you are grateful for today.'),
      seg('They can be big or small. A person, a moment, a simple pleasure.'),
      seg('Feel the warmth of gratitude in your chest as you hold each one.'),
      seg('Gratitude opens the heart. Let that warmth spread through your entire being.'),
    ]),
  },
  {
    id: 'self-compassion',
    categoryId: 'gratitude',
    title: 'Self-Compassion',
    description: 'Offer yourself the same kindness you would give a dear friend.',
    duration: 7,
    script: buildScript('Self-Compassion', [
      seg('Place your hand over your heart. Feel its steady rhythm.'),
      seg('Think of something difficult you are going through, or have gone through.'),
      seg('Now imagine a dear friend going through the same thing. What would you say to them?'),
      seg('Offer those same words to yourself. You deserve the same compassion.'),
      seg('Repeat silently: May I be kind to myself. May I accept myself as I am.'),
    ]),
  },
  {
    id: 'loving-kindness',
    categoryId: 'gratitude',
    title: 'Loving-Kindness',
    description: 'Send wishes of well-being to yourself and others.',
    duration: 8,
    script: buildScript('Loving-Kindness', [
      seg('Begin by directing loving-kindness toward yourself.'),
      seg('Silently repeat: May I be happy. May I be healthy. May I be safe. May I live with ease.'),
      seg('Now bring to mind someone you love. Send them the same wishes.'),
      seg('May you be happy. May you be healthy. May you be safe. May you live with ease.'),
      seg('Expand to all beings everywhere. May all beings be happy, healthy, safe, and at ease.'),
    ]),
  },

  // ── Quick Reset ──
  {
    id: 'two-min-breath',
    categoryId: 'quick-reset',
    title: '2-Min Breath',
    description: 'A quick breathing reset for busy moments.',
    duration: 2,
    breathingPattern: { inhale: 4, hold: 0, exhale: 4, holdAfter: 0 },
    script: buildScript('Two Minute Breath', [
      seg('Two minutes is enough. Breathe in for four. Out for four.'),
      seg('Let everything else wait. Just this breath. Just this moment.'),
    ]),
  },
  {
    id: 'three-min-desk-reset',
    categoryId: 'quick-reset',
    title: '3-Min Desk Reset',
    description: 'Refresh your mind without leaving your desk.',
    duration: 3,
    script: buildScript('Desk Reset', [
      seg('Sit up straight. Roll your shoulders back. Take a deep breath.'),
      seg('Close your eyes for just a moment. Clear the mental tab clutter.'),
      seg('Three breaths. In through the nose, out through the mouth.'),
      seg('Open your eyes. You are refreshed and ready.'),
    ]),
  },
  {
    id: 'five-min-calm',
    categoryId: 'quick-reset',
    title: '5-Min Calm',
    description: 'Five minutes to restore your inner calm.',
    duration: 5,
    script: buildScript('Five Minute Calm', [
      seg('You have five minutes. That is all you need.'),
      seg('Breathe slowly. With each exhale, release one source of tension.'),
      seg('Your shoulders. Your jaw. Your stomach. Your mind.'),
      seg('Rest in the calm that is always available beneath the surface noise.'),
    ]),
  },
]

export function getSessionsByCategory(categoryId: string) {
  return sessions.filter((s) => s.categoryId === categoryId)
}

export function getSessionById(id: string) {
  return sessions.find((s) => s.id === id)
}

export function getSessionCountByCategory(categoryId: string) {
  return sessions.filter((s) => s.categoryId === categoryId).length
}
