import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { History, Calendar, Trash2 } from 'lucide-react';
import { type MoodEntry } from '@/types/mood';
import { cn } from '@/lib/utils';

interface MoodHistoryProps {
  entries: MoodEntry[];
  onDeleteEntry: (id: string) => void;
}

export function MoodHistory({ entries, onDeleteEntry }: MoodHistoryProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  if (entries.length === 0) {
    return (
      <Card className="mood-card p-6 w-full max-w-2xl text-center">
        <div className="space-y-3">
          <History className="w-12 h-12 mx-auto text-muted-foreground/50" />
          <h3 className="text-lg font-medium text-foreground">No mood entries yet</h3>
          <p className="text-sm text-muted-foreground">
            Start tracking your daily vibes to see your mood journey
          </p>
        </div>
      </Card>
    );
  }

  const displayedEntries = isExpanded ? entries : entries.slice(0, 5);
  const hasMore = entries.length > 5;

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);

    if (date.toDateString() === today.toDateString()) {
      return 'Today';
    } else if (date.toDateString() === yesterday.toDateString()) {
      return 'Yesterday';
    } else {
      return date.toLocaleDateString('en-US', { 
        month: 'short', 
        day: 'numeric',
        year: date.getFullYear() !== today.getFullYear() ? 'numeric' : undefined
      });
    }
  };

  const getMoodColor = (category: string) => {
    switch (category) {
      case 'happy': return 'bg-happy-primary text-white';
      case 'calm': return 'bg-calm-primary text-white';
      case 'energetic': return 'bg-energetic-primary text-white';
      case 'sad': return 'bg-sad-primary text-white';
      case 'angry': return 'bg-angry-primary text-white';
      case 'thoughtful': return 'bg-thoughtful-primary text-white';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  return (
    <Card className="mood-card p-6 w-full max-w-2xl">
      <div className="space-y-4">
        <div className="flex items-center gap-3 mb-4">
          <Calendar className="w-5 h-5 text-primary" />
          <h3 className="text-lg font-semibold text-foreground">Mood Journey</h3>
          <Badge variant="secondary" className="ml-auto">
            {entries.length} {entries.length === 1 ? 'entry' : 'entries'}
          </Badge>
        </div>

        <ScrollArea className="h-80">
          <div className="space-y-3">
            {displayedEntries.map((entry) => (
              <div
                key={entry.id}
                className="flex items-center justify-between p-4 rounded-lg bg-accent/30 hover:bg-accent/50 transition-colors group"
              >
                <div className="flex items-center gap-3 flex-1">
                  <span className="text-2xl">{entry.emoji}</span>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <Badge className={cn("text-xs", getMoodColor(entry.category))}>
                        {entry.mood}
                      </Badge>
                      <span className="text-sm text-muted-foreground">
                        {formatDate(entry.date)}
                      </span>
                    </div>
                    {entry.description && (
                      <p className="text-sm text-foreground/80 mt-1">
                        {entry.description}
                      </p>
                    )}
                  </div>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => onDeleteEntry(entry.id)}
                  className="opacity-0 group-hover:opacity-100 transition-opacity text-destructive hover:text-destructive"
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            ))}
          </div>
        </ScrollArea>

        {hasMore && (
          <Button
            variant="outline"
            onClick={() => setIsExpanded(!isExpanded)}
            className="w-full mt-4"
          >
            {isExpanded ? 'Show less' : `Show ${entries.length - 5} more entries`}
          </Button>
        )}
      </div>
    </Card>
  );
}