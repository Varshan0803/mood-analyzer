import { useState, useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Slider } from '@/components/ui/slider';
import { Play, Pause, Volume2, VolumeX } from 'lucide-react';
import { type MoodCategory } from '@/types/mood';
import { cn } from '@/lib/utils';

interface MoodMusicPlayerProps {
  mood?: MoodCategory;
  className?: string;
}

// Music file mappings - users can replace these with their actual files
const MOOD_MUSIC: Record<MoodCategory, string> = {
  happy: '/music/happy-mood.mp3',
  calm: '/music/calm-mood.mp3', 
  energetic: '/music/energetic-mood.mp3',
  sad: '/music/sad-mood.mp3',
  angry: '/music/angry-mood.mp3',
  thoughtful: '/music/thoughtful-mood.mp3'
};

export function MoodMusicPlayer({ mood, className }: MoodMusicPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState([70]);
  const [isMuted, setIsMuted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const audioRef = useRef<HTMLAudioElement>(null);

  // Update audio source when mood changes
  useEffect(() => {
    if (mood && audioRef.current) {
      const newSrc = MOOD_MUSIC[mood];
      if (audioRef.current.src !== newSrc) {
        audioRef.current.src = newSrc;
        setIsPlaying(false);
        setCurrentTime(0);
      }
    }
  }, [mood]);

  // Update volume
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = isMuted ? 0 : volume[0] / 100;
    }
  }, [volume, isMuted]);

  // Update time
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const updateTime = () => setCurrentTime(audio.currentTime);
    const updateDuration = () => setDuration(audio.duration);

    audio.addEventListener('timeupdate', updateTime);
    audio.addEventListener('loadedmetadata', updateDuration);
    audio.addEventListener('ended', () => setIsPlaying(false));

    return () => {
      audio.removeEventListener('timeupdate', updateTime);
      audio.removeEventListener('loadedmetadata', updateDuration);
      audio.removeEventListener('ended', () => setIsPlaying(false));
    };
  }, []);

  const togglePlay = () => {
    if (!audioRef.current || !mood) return;

    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play().catch(() => {
        // Handle autoplay restrictions gracefully
        setIsPlaying(false);
      });
    }
    setIsPlaying(!isPlaying);
  };

  const toggleMute = () => {
    setIsMuted(!isMuted);
  };

  const formatTime = (time: number) => {
    if (isNaN(time)) return '0:00';
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  if (!mood) return null;

  return (
    <Card className={cn("music-player p-4 bg-background/80 backdrop-blur-sm border-border/50", className)}>
      <audio ref={audioRef} preload="metadata" />
      
      <div className="space-y-4">
        {/* Header */}
        <div className="text-center">
          <h3 className="text-sm font-medium text-foreground/80">
            🎵 {mood.charAt(0).toUpperCase() + mood.slice(1)} Vibes
          </h3>
        </div>

        {/* Progress Bar */}
        <div className="space-y-2">
          <Slider
            value={[duration ? (currentTime / duration) * 100 : 0]}
            onValueChange={([value]) => {
              if (audioRef.current && duration) {
                audioRef.current.currentTime = (value / 100) * duration;
              }
            }}
            max={100}
            step={1}
            className="w-full"
          />
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>{formatTime(currentTime)}</span>
            <span>{formatTime(duration)}</span>
          </div>
        </div>

        {/* Controls */}
        <div className="flex items-center justify-between">
          <Button
            variant="ghost"
            size="sm"
            onClick={toggleMute}
            className="h-8 w-8 p-0"
          >
            {isMuted ? (
              <VolumeX className="h-4 w-4" />
            ) : (
              <Volume2 className="h-4 w-4" />
            )}
          </Button>

          <Button
            variant="outline"
            size="sm"
            onClick={togglePlay}
            className="h-10 w-10 p-0 rounded-full"
            disabled={!mood}
          >
            {isPlaying ? (
              <Pause className="h-4 w-4" />
            ) : (
              <Play className="h-4 w-4 ml-0.5" />
            )}
          </Button>

          <div className="flex items-center gap-2 min-w-[80px]">
            <Volume2 className="h-3 w-3 text-muted-foreground" />
            <Slider
              value={volume}
              onValueChange={setVolume}
              max={100}
              step={1}
              className="w-12"
            />
          </div>
        </div>
      </div>
    </Card>
  );
}