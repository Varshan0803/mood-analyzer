import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Film } from 'lucide-react';
import { type MoodCategory } from '@/types/mood';
import { MOOD_MOVIES } from '@/types/movies';

interface MoodMoviesProps {
  mood: MoodCategory;
}

export function MoodMovies({ mood }: MoodMoviesProps) {
  const movies = MOOD_MOVIES[mood];

  return (
    <Card className="mood-card p-6 w-full max-w-2xl">
      <div className="space-y-4">
        <div className="flex items-center gap-3 mb-4">
          <Film className="w-6 h-6 text-primary" />
          <h3 className="text-xl font-semibold text-foreground">
            Movie Recommendations
          </h3>
        </div>

        <div className="space-y-3">
          {movies.map((movie, index) => (
            <div key={index} className="border border-border rounded-lg p-4 bg-card/50">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <h4 className="font-medium text-foreground">
                    {movie.title}
                  </h4>
                  <Badge variant="secondary" className="mt-1">
                    {movie.year}
                  </Badge>
                  <p className="text-sm text-muted-foreground mt-2">
                    {movie.reason}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Card>
  );
}
