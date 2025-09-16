import { useEffect, useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { RefreshCw } from 'lucide-react';
import { type MoodOption } from '@/types/mood';
import { cn } from '@/lib/utils';

interface MoodQuoteProps {
  moodOption: MoodOption;
}

export function MoodQuote({ moodOption }: MoodQuoteProps) {
  const [currentQuote, setCurrentQuote] = useState('');
  const [isAnimating, setIsAnimating] = useState(false);

  const getRandomQuote = () => {
    const quotes = moodOption.quotes;
    let newQuote;
    do {
      newQuote = quotes[Math.floor(Math.random() * quotes.length)];
    } while (newQuote === currentQuote && quotes.length > 1);
    return newQuote;
  };

  const refreshQuote = () => {
    setIsAnimating(true);
    setTimeout(() => {
      setCurrentQuote(getRandomQuote());
      setIsAnimating(false);
    }, 300);
  };

  useEffect(() => {
    setCurrentQuote(getRandomQuote());
  }, [moodOption]);

  return (
    <Card className="mood-card p-6 w-full max-w-2xl text-center">
      <div className="space-y-4">
        <div className="flex items-center justify-center gap-3">
          <span className="text-4xl">{moodOption.emoji}</span>
          <div>
            <h3 className="text-xl font-semibold text-foreground">
              Feeling {moodOption.label}
            </h3>
            <p className="text-sm text-muted-foreground">
              {moodOption.description}
            </p>
          </div>
        </div>

        <div className={cn(
          "transition-all duration-300",
          isAnimating ? "opacity-0 transform scale-95" : "opacity-100 transform scale-100"
        )}>
          <blockquote className="text-lg italic text-foreground/90 leading-relaxed">
            "{currentQuote}"
          </blockquote>
        </div>

        <Button
          variant="ghost"
          size="sm"
          onClick={refreshQuote}
          className="mt-4 text-muted-foreground hover:text-foreground"
          disabled={isAnimating}
        >
          <RefreshCw className={cn("w-4 h-4 mr-2", isAnimating && "animate-spin")} />
          New quote
        </Button>
      </div>
    </Card>
  );
}