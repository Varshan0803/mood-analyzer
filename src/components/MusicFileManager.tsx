import React from 'react';
import { Card } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Music, Upload, CheckCircle } from 'lucide-react';

// Simple component to guide users on music file setup
export function MusicFileManager() {
  const musicFiles = [
    { mood: 'Happy', filename: 'happy-mood.mp3', emoji: '😊' },
    { mood: 'Calm', filename: 'calm-mood.mp3', emoji: '😌' },
    { mood: 'Energetic', filename: 'energetic-mood.mp3', emoji: '⚡' },
    { mood: 'Sad', filename: 'sad-mood.mp3', emoji: '😔' },
    { mood: 'Angry', filename: 'angry-mood.mp3', emoji: '😤' },
    { mood: 'Thoughtful', filename: 'thoughtful-mood.mp3', emoji: '💭' }
  ];

  return (
    <Card className="p-6 space-y-4">
      <div className="flex items-center gap-2 mb-4">
        <Music className="w-5 h-5 text-primary" />
        <h3 className="font-semibold">Music Files Setup</h3>
      </div>

      <Alert>
        <Upload className="h-4 w-4" />
        <AlertDescription>
          Add your MP3 files to the <code>/public/music/</code> folder with these exact names for mood-based music playback.
        </AlertDescription>
      </Alert>

      <div className="grid gap-3">
        <h4 className="font-medium text-sm">Required Music Files:</h4>
        {musicFiles.map((file) => (
          <div key={file.filename} className="flex items-center justify-between p-3 bg-accent/30 rounded-lg">
            <div className="flex items-center gap-3">
              <span className="text-lg">{file.emoji}</span>
              <div>
                <p className="font-medium text-sm">{file.mood} Mood</p>
                <p className="text-xs text-muted-foreground font-mono">{file.filename}</p>
              </div>
            </div>
            <CheckCircle className="w-4 h-4 text-muted-foreground" />
          </div>
        ))}
      </div>

      <div className="text-xs text-muted-foreground space-y-1">
        <p><strong>File Requirements:</strong></p>
        <ul className="list-disc list-inside space-y-1 ml-2">
          <li>Format: MP3</li>
          <li>Quality: 128kbps minimum recommended</li>
          <li>Duration: 3-5 minutes ideal</li>
          <li>Volume: Normalized levels</li>
        </ul>
      </div>
    </Card>
  );
}