import { useEffect, useState } from 'react';
import { type MoodCategory } from '@/types/mood';
import { cn } from '@/lib/utils';

interface MoodBackgroundProps {
  mood?: MoodCategory;
  children: React.ReactNode;
}

export function MoodBackground({ mood, children }: MoodBackgroundProps) {
  const [isTransitioning, setIsTransitioning] = useState(false);

  useEffect(() => {
    if (mood) {
      setIsTransitioning(true);
      const timer = setTimeout(() => setIsTransitioning(false), 600);
      return () => clearTimeout(timer);
    }
  }, [mood]);

  const getMoodBackgroundClass = (moodCategory?: MoodCategory) => {
    if (!moodCategory) return 'bg-gradient-to-br from-pink-200 via-purple-200 to-indigo-200';
    
    switch (moodCategory) {
      case 'happy':
        return 'mood-bg-happy';
      case 'calm':
        return 'mood-bg-calm';
      case 'energetic':
        return 'mood-bg-energetic';
      case 'sad':
        return 'mood-bg-sad';
      case 'angry':
        return 'mood-bg-angry';
      case 'thoughtful':
        return 'mood-bg-thoughtful';
      default:
        return 'bg-gradient-to-br from-background to-secondary/20';
    }
  };

  return (
    <div className={cn(
      "min-h-screen transition-all duration-1000 ease-in-out relative overflow-hidden",
      getMoodBackgroundClass(mood),
      isTransitioning && "scale-105"
    )}>
      {/* Floating particles effect */}
      <div className="absolute inset-0 pointer-events-none">
        {mood && Array.from({ length: 12 }, (_, i) => (
          <div
            key={i}
            className={cn(
              "absolute w-2 h-2 rounded-full opacity-30 float-element",
              mood === 'happy' && "bg-happy-accent",
              mood === 'calm' && "bg-calm-accent",
              mood === 'energetic' && "bg-energetic-accent",
              mood === 'sad' && "bg-sad-accent",
              mood === 'angry' && "bg-angry-accent",
              mood === 'thoughtful' && "bg-thoughtful-accent"
            )}
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 6}s`,
              animationDuration: `${4 + Math.random() * 4}s`
            }}
          />
        ))}
      </div>

      {/* Overlay for better content readability */}
      <div className="absolute inset-0 bg-black/5" />
      
      {/* Content */}
      <div className="relative z-10">
        {children}
      </div>
    </div>
  );
}