export interface MoodEntry {
  id: string;
  mood: string;
  emoji: string;
  description?: string;
  date: string;
  timestamp: number;
  category: MoodCategory;
  aiAnalyzed?: boolean;
}

export type MoodCategory = 'happy' | 'calm' | 'energetic' | 'sad' | 'angry' | 'thoughtful';

export interface MoodOption {
  category: MoodCategory;
  emoji: string;
  label: string;
  description: string;
  quotes: string[];
}

export const MOOD_OPTIONS: MoodOption[] = [
  {
    category: 'happy',
    emoji: '😊',
    label: 'Happy',
    description: 'Feeling joyful and positive',
    quotes: [
      "Happiness is not something ready made. It comes from your own actions. - Dalai Lama",
      "The purpose of our lives is to be happy. - Dalai Lama",
      "Happiness is a choice, not a result.",
      "Today is a good day to have a good day!",
      "Smile, breathe, and go slowly."
    ]
  },
  {
    category: 'calm',
    emoji: '😌',
    label: 'Calm',
    description: 'Peaceful and serene state of mind',
    quotes: [
      "Peace comes from within. Do not seek it without. - Buddha",
      "In the midst of movement and chaos, keep stillness inside of you.",
      "Calm mind brings inner strength and self-confidence.",
      "The quieter you become, the more you can hear.",
      "Sometimes the most productive thing you can do is relax."
    ]
  },
  {
    category: 'energetic',
    emoji: '⚡',
    label: 'Energetic',
    description: 'Full of energy and enthusiasm',
    quotes: [
      "Energy and persistence conquer all things. - Benjamin Franklin",
      "The energy of the mind is the essence of life. - Aristotle",
      "Your positive energy can light up the world!",
      "Channel your energy into something beautiful today.",
      "High energy creates more energy, more opportunity, more results."
    ]
  },
  {
    category: 'sad',
    emoji: '😔',
    label: 'Sad',
    description: 'Feeling down or melancholic',
    quotes: [
      "Every storm runs out of rain. This feeling will pass.",
      "It's okay to not be okay sometimes.",
      "Tears are words that the heart can't express.",
      "Even the darkest night will end and the sun will rise.",
      "Be kind to yourself. You're doing better than you think."
    ]
  },
  {
    category: 'angry',
    emoji: '😤',
    label: 'Angry',
    description: 'Feeling frustrated or irritated',
    quotes: [
      "Anger is an acid that can do more harm to the vessel in which it is stored than to anything on which it is poured.",
      "For every minute you remain angry, you give up sixty seconds of peace of mind.",
      "Transform your anger into fuel for positive change.",
      "Take a deep breath. This feeling will pass.",
      "Your feelings are valid. Use this energy wisely."
    ]
  },
  {
    category: 'thoughtful',
    emoji: '💭',
    label: 'Thoughtful',
    description: 'In a reflective and contemplative mood',
    quotes: [
      "The unexamined life is not worth living. - Socrates",
      "Thinking is the hardest work there is, which is probably why so few engage in it.",
      "In quiet moments, wisdom speaks the loudest.",
      "Reflection is the beginning of wisdom.",
      "Sometimes you need to sit quietly and think deeply."
    ]
  }
];