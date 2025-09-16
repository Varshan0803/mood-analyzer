import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Card } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Loader2 } from 'lucide-react';
import { MOOD_OPTIONS, type MoodCategory, type MoodOption } from '@/types/mood';
import { GeminiApiManager } from '@/utils/geminiApi';
import { ApiKeyManager } from './ApiKeyManager';
import { cn } from '@/lib/utils';

interface MoodSelectorProps {
  onMoodSelect: (mood: MoodOption, description?: string, aiAnalyzed?: boolean) => void;
  selectedMood?: MoodCategory;
}

export function MoodSelector({ onMoodSelect, selectedMood }: MoodSelectorProps) {
  const [description, setDescription] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [hasApiKey, setHasApiKey] = useState(false);

  const handleMoodClick = async (moodOption: MoodOption) => {
    // If there's description and API key, try AI analysis
    if (description.trim() && hasApiKey && GeminiApiManager.hasApiKey()) {
      setIsAnalyzing(true);
      try {
        const aiResult = await GeminiApiManager.analyzeMoodFromText(description);
        if (aiResult) {
          // Find matching mood option from AI result
          const aiMoodOption = MOOD_OPTIONS.find(m => m.category === aiResult.category);
          if (aiMoodOption) {
            onMoodSelect(aiMoodOption, description, true);
            setDescription('');
            setIsAnalyzing(false);
            return;
          }
        }
      } catch (error) {
        console.error('AI analysis failed:', error);
      }
      setIsAnalyzing(false);
    }
    
    // Fallback to manual selection
    onMoodSelect(moodOption, description, false);
    setDescription('');
  };

  return (
    <Card className="mood-card p-8 w-full max-w-2xl">
      <div className="space-y-6">
        <div className="text-center">
          <h2 className="text-3xl font-bold mb-2 text-foreground">
            How are you feeling today?
          </h2>
          <p className="text-muted-foreground">
            Select your vibe and watch the world transform around you
          </p>
        </div>

        <div className="space-y-4">
          <ApiKeyManager onApiKeySet={setHasApiKey} />
          
          <div className="space-y-3">
            <label htmlFor="mood-description" className="text-sm font-medium text-foreground block">
              Tell us more about your day (optional)
            </label>
            <Textarea
              id="mood-description"
              placeholder={hasApiKey 
                ? "Describe your day, thoughts, or feelings... AI will help analyze your mood automatically." 
                : "Describe your day, thoughts, or feelings... (Setup AI for automatic mood analysis)"
              }
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full min-h-[100px] resize-none"
              rows={4}
              disabled={isAnalyzing}
            />
            {hasApiKey && description.trim() && (
              <Alert>
                <AlertDescription className="text-sm">
                  💡 AI will analyze your text to suggest the best mood when you select any option
                </AlertDescription>
              </Alert>
            )}
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {MOOD_OPTIONS.map((mood) => (
            <Button
              key={mood.category}
              variant="outline"
              size="lg"
              disabled={isAnalyzing}
              className={cn(
                "mood-button h-24 flex-col gap-2 relative",
                selectedMood === mood.category && "ring-2 ring-primary"
              )}
              onClick={() => handleMoodClick(mood)}
            >
              {isAnalyzing ? (
                <Loader2 className="w-6 h-6 animate-spin" />
              ) : (
                <>
                  <span className="text-3xl">{mood.emoji}</span>
                  <span className="text-sm font-medium">{mood.label}</span>
                </>
              )}
            </Button>
          ))}
        </div>

        {isAnalyzing && (
          <div className="text-center p-4 rounded-lg bg-accent/50">
            <p className="text-sm text-muted-foreground">
              🤖 Analyzing your mood with AI...
            </p>
          </div>
        )}
      </div>
    </Card>
  );
}