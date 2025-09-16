import { useState, useEffect } from 'react';
import { MoodBackground } from '@/components/MoodBackground';
import { MoodSelector } from '@/components/MoodSelector';
import { MoodQuote } from '@/components/MoodQuote';
import { MoodHistory } from '@/components/MoodHistory';
import { MoodMusicPlayer } from '@/components/MoodMusicPlayer';
import { Button } from '@/components/ui/button';
import { useMoodStorage } from '@/hooks/useMoodStorage';
import { type MoodOption } from '@/types/mood';
import { useToast } from '@/hooks/use-toast';
import { ExcelExporter } from '@/utils/excelExport';
import { Download } from 'lucide-react';
import { MoodMovies } from '@/components/MoodMovies';

const Index = () => {
  const [currentMood, setCurrentMood] = useState<MoodOption | null>(null);
  const [view, setView] = useState<'welcome' | 'selector' | 'quote' | 'history'>('welcome');
  const { entries, addEntry, deleteEntry, getTodayEntry } = useMoodStorage();
  const { toast } = useToast();

  useEffect(() => {
    const todayEntry = getTodayEntry();
    if (todayEntry) {
      setView('quote');
      const { MOOD_OPTIONS } = require('@/types/mood');
      const moodOption = MOOD_OPTIONS.find(m => m.category === todayEntry.category);
      if (moodOption) {
        setCurrentMood(moodOption);
      }
    }
  }, []);

  const handleMoodSelect = async (moodOption: MoodOption, description?: string, aiAnalyzed?: boolean) => {
    const today = new Date();
    const todayEntry = getTodayEntry();

    if (todayEntry) {
      deleteEntry(todayEntry.id);
    }

    addEntry({
      mood: moodOption.label,
      emoji: moodOption.emoji,
      description: description || '',
      date: today.toISOString().split('T')[0],
      category: moodOption.category,
      aiAnalyzed: aiAnalyzed || false,
    });

    setCurrentMood(moodOption);
    setView('quote');

    toast({
      title: `Mood logged: ${moodOption.emoji} ${moodOption.label}`,
      description: aiAnalyzed ? "AI analyzed your mood from your description" : "Your vibe has been saved to your journal",
    });
  };

  const handleDeleteEntry = (id: string) => {
    deleteEntry(id);
    toast({
      title: "Entry deleted",
      description: "Mood entry has been removed from your journal",
    });
  };

  const renderCurrentView = () => {
    switch (view) {
      case 'welcome':
        return (
      <div className="p-6 text-center max-w-xl mx-auto space-y-6">
        <h2 className="text-5xl font-extrabold mb-4 bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 bg-clip-text text-transparent tracking-tight">
          Welcome to Neon Vibe
        </h2>
        <p className="text-lg text-gray-700 leading-relaxed">
          Your digital mood sanctuary. Track your emotions with calm and clarity. Neon Vibe helps you understand your feelings and discover personalized movie and music recommendations to match your mood.
        </p>
        <Button onClick={() => setView('selector')} className="px-8 py-4 text-lg font-semibold bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg hover:brightness-110" variant="default">
          Enter the Vibe Zone
        </Button>

        <div className="bg-gradient-to-r from-pink-200 via-purple-200 to-indigo-200 rounded-lg shadow-lg p-6 text-left text-gray-800">
          <h3 className="text-2xl font-semibold mb-3">About Neon Vibe</h3>
          <p className="mb-2">
            Neon Vibe is your personal mood journal and vibe enhancer. Log your daily emotions, get inspiring quotes, and enjoy curated movie and music suggestions tailored to how you feel.
          </p>
          <p>
            Whether you're happy, calm, energetic, sad, angry, or thoughtful, Neon Vibe is here to support your emotional journey with positivity and creativity.
          </p>
        </div>
      </div>
        );
      case 'selector':
        return (
          <MoodSelector
            onMoodSelect={handleMoodSelect}
            selectedMood={currentMood?.category}
          />
        );
      case 'quote':
        return currentMood ? (
          <>
            <MoodQuote moodOption={currentMood} />
            <div className="mt-6">
              <MoodMovies mood={currentMood.category} />
            </div>
          </>
        ) : null;
      case 'history':
        return (
          <MoodHistory
            entries={entries}
            onDeleteEntry={handleDeleteEntry}
          />
        );
      default:
        return null;
    }
  };

  return (
    <MoodBackground mood={currentMood?.category}>
      <div className="flex h-screen text-gray-900">
        {/* Sidebar */}
        <nav className="w-64 bg-white/80 backdrop-blur-md border-r border-white/20 p-6 flex flex-col justify-between shadow-lg">
          <div>
            <h1 className="text-3xl font-bold mb-8 bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 bg-clip-text text-transparent">
              Neon Mood Journal
            </h1>
            <div className="flex flex-col space-y-4">
              <Button
                variant={view === 'selector' ? 'default' : 'secondary'}
                onClick={() => setView('selector')}
                className={`w-full shadow-md ${
                  view === 'selector' ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg' : 'bg-white/90 hover:bg-white'
                }`}
              >
                New Entry
              </Button>
              {currentMood && (
                <Button
                  variant={view === 'quote' ? 'default' : 'secondary'}
                  onClick={() => setView('quote')}
                  className={`w-full shadow-md ${
                    view === 'quote' ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg' : 'bg-white/90 hover:bg-white'
                  }`}
                >
                  Today's Vibe
                </Button>
              )}
              {entries.length > 0 && (
                <>
                  <Button
                    variant={view === 'history' ? 'default' : 'secondary'}
                    onClick={() => setView('history')}
                    className={`w-full shadow-md ${
                      view === 'history' ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg' : 'bg-white/90 hover:bg-white'
                    }`}
                  >
                    Journal ({entries.length})
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => ExcelExporter.exportMoodHistory(entries)}
                    className="w-full flex items-center justify-center gap-2 bg-white/90 hover:bg-white shadow-md"
                  >
                    <Download className="w-5 h-5" />
                    Export Excel
                  </Button>
                </>
              )}
            </div>
          </div>
          <footer className="text-sm text-gray-600 text-center">
            ✨ Your emotions are valid. Your journey matters. ✨
          </footer>
        </nav>

        {/* Main Content */}
        <main className="flex-1 p-8 overflow-auto">
          {renderCurrentView()}

          {currentMood && (
            <div className="mt-8 max-w-md mx-auto">
              <MoodMusicPlayer mood={currentMood.category} />
            </div>
          )}
        </main>
      </div>
    </MoodBackground>
  );
};

export default Index;
