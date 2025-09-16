// Gemini API Integration for Mood Analysis
// WARNING: API key is stored in localStorage - not secure for production use

interface GeminiResponse {
  candidates?: Array<{
    content: {
      parts: Array<{ text: string }>;
    };
  }>;
}

export class GeminiApiManager {
  private static readonly API_KEY_STORAGE = 'gemini_api_key';
  private static readonly API_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent';

  static setApiKey(apiKey: string): void {
    localStorage.setItem(this.API_KEY_STORAGE, apiKey);
  }

  static getApiKey(): string | null {
    return localStorage.getItem(this.API_KEY_STORAGE);
  }

  static hasApiKey(): boolean {
    return !!this.getApiKey();
  }

  static async analyzeMoodFromText(text: string): Promise<{
    mood: string;
    category: 'happy' | 'calm' | 'energetic' | 'sad' | 'angry' | 'thoughtful';
    confidence: number;
    analysis: string;
  } | null> {
    const apiKey = this.getApiKey();
    if (!apiKey || !text.trim()) return null;

    try {
      const prompt = `Analyze the following text and determine the person's mood. Respond ONLY with a JSON object in this exact format:
{
  "mood": "specific mood word",
  "category": "one of: happy, calm, energetic, sad, angry, thoughtful",
  "confidence": 0.85,
  "analysis": "brief explanation of why you chose this mood"
}

Text to analyze: "${text}"`;

      const response = await fetch(`${this.API_URL}?key=${apiKey}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          contents: [{
            parts: [{ text: prompt }]
          }]
        })
      });

      if (!response.ok) {
        throw new Error(`API request failed: ${response.status}`);
      }

      const data: GeminiResponse = await response.json();
      const text_response = data.candidates?.[0]?.content?.parts?.[0]?.text;
      
      if (text_response) {
        // Extract JSON from response
        const jsonMatch = text_response.match(/\{[\s\S]*\}/);
        if (jsonMatch) {
          return JSON.parse(jsonMatch[0]);
        }
      }
      
      return null;
    } catch (error) {
      console.error('Gemini API Error:', error);
      return null;
    }
  }
}