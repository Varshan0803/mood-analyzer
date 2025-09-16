import * as XLSX from 'xlsx';
import { type MoodEntry } from '@/types/mood';

export interface ExcelMoodEntry {
  Date: string;
  Mood: string;
  Category: string;
  Emoji: string;
  Description: string;
  'Analysis Source': string;
}

export class ExcelExporter {
  static exportMoodHistory(entries: MoodEntry[]): void {
    // Prepare data for Excel
    const excelData: ExcelMoodEntry[] = entries.map(entry => ({
      Date: new Date(entry.date).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      }),
      Mood: entry.mood,
      Category: entry.category,
      Emoji: entry.emoji,
      Description: entry.description || 'No description provided',
      'Analysis Source': entry.aiAnalyzed ? 'AI Analysis' : 'Manual Selection'
    }));

    // Create workbook
    const wb = XLSX.utils.book_new();
    
    // Create main data sheet
    const ws = XLSX.utils.json_to_sheet(excelData);
    
    // Set column widths
    const colWidths = [
      { wch: 15 }, // Date
      { wch: 15 }, // Mood
      { wch: 12 }, // Category
      { wch: 8 },  // Emoji
      { wch: 40 }, // Description
      { wch: 15 }  // Analysis Source
    ];
    ws['!cols'] = colWidths;

    XLSX.utils.book_append_sheet(wb, ws, 'Mood History');

    // Create summary sheet
    const summary = this.createSummaryData(entries);
    const summaryWs = XLSX.utils.json_to_sheet(summary);
    XLSX.utils.book_append_sheet(wb, summaryWs, 'Summary');

    // Generate filename with current date
    const today = new Date().toISOString().split('T')[0];
    const filename = `MoodVibe_Journal_${today}.xlsx`;

    // Save file
    XLSX.writeFile(wb, filename);
  }

  private static createSummaryData(entries: MoodEntry[]) {
    const categoryCount: Record<string, number> = {};
    const moodCount: Record<string, number> = {};
    
    entries.forEach(entry => {
      categoryCount[entry.category] = (categoryCount[entry.category] || 0) + 1;
      moodCount[entry.mood] = (moodCount[entry.mood] || 0) + 1;
    });

    const summary = [
      { Metric: 'Total Entries', Value: entries.length },
      { Metric: 'Date Range', Value: entries.length > 0 ? `${entries[entries.length - 1].date} to ${entries[0].date}` : 'No entries' },
      { Metric: '', Value: '' }, // Empty row
      { Metric: 'MOOD CATEGORIES', Value: '' },
    ];

    // Add category breakdown
    Object.entries(categoryCount)
      .sort(([,a], [,b]) => b - a)
      .forEach(([category, count]) => {
        const percentage = ((count / entries.length) * 100).toFixed(1);
        summary.push({
          Metric: `${category.charAt(0).toUpperCase() + category.slice(1)}`,
          Value: `${count} entries (${percentage}%)`
        });
      });

    summary.push({ Metric: '', Value: '' }); // Empty row
    summary.push({ Metric: 'TOP MOODS', Value: '' });

    // Add top moods
    Object.entries(moodCount)
      .sort(([,a], [,b]) => b - a)
      .slice(0, 5)
      .forEach(([mood, count]) => {
        summary.push({
          Metric: mood,
          Value: `${count} times`
        });
      });

    return summary;
  }
}