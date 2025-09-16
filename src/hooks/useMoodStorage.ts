import { useState, useEffect } from 'react';
import { type MoodEntry } from '@/types/mood';

const STORAGE_KEY = 'moodvibe-entries';

export function useMoodStorage() {
  const [entries, setEntries] = useState<MoodEntry[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  // Load entries from localStorage on mount
  useEffect(() => {
    const loadEntries = () => {
      try {
        const stored = localStorage.getItem(STORAGE_KEY);
        if (stored) {
          const parsed = JSON.parse(stored);
          // Sort by timestamp descending (newest first)
          const sorted = parsed.sort((a: MoodEntry, b: MoodEntry) => b.timestamp - a.timestamp);
          setEntries(sorted);
        }
      } catch (error) {
        console.error('Failed to load mood entries:', error);
        // If there's an error, clear corrupted data
        localStorage.removeItem(STORAGE_KEY);
      } finally {
        setIsLoaded(true);
      }
    };

    loadEntries();
  }, []);

  // Save entries to localStorage whenever entries change
  useEffect(() => {
    if (isLoaded) {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
      } catch (error) {
        console.error('Failed to save mood entries:', error);
      }
    }
  }, [entries, isLoaded]);

  const addEntry = (entry: Omit<MoodEntry, 'id' | 'timestamp'>) => {
    const newEntry: MoodEntry = {
      ...entry,
      id: `mood_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      timestamp: Date.now(),
    };
    
    setEntries(prev => [newEntry, ...prev]);
    return newEntry;
  };

  const deleteEntry = (id: string) => {
    setEntries(prev => prev.filter(entry => entry.id !== id));
  };

  const clearAllEntries = () => {
    setEntries([]);
  };

  // Get today's entry (if any)
  const getTodayEntry = (): MoodEntry | undefined => {
    const today = new Date().toDateString();
    return entries.find(entry => new Date(entry.date).toDateString() === today);
  };

  // Get entries for a specific date range
  const getEntriesInRange = (startDate: Date, endDate: Date): MoodEntry[] => {
    return entries.filter(entry => {
      const entryDate = new Date(entry.date);
      return entryDate >= startDate && entryDate <= endDate;
    });
  };

  // Get mood statistics
  const getMoodStats = () => {
    if (entries.length === 0) return {};
    
    const stats: Record<string, number> = {};
    entries.forEach(entry => {
      stats[entry.category] = (stats[entry.category] || 0) + 1;
    });
    
    return stats;
  };

  return {
    entries,
    isLoaded,
    addEntry,
    deleteEntry,
    clearAllEntries,
    getTodayEntry,
    getEntriesInRange,
    getMoodStats,
  };
}