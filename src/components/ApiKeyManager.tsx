import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Key, AlertTriangle, CheckCircle } from 'lucide-react';
import { GeminiApiManager } from '@/utils/geminiApi';

interface ApiKeyManagerProps {
  onApiKeySet?: (hasKey: boolean) => void;
}

export function ApiKeyManager({ onApiKeySet }: ApiKeyManagerProps) {
  const [apiKey, setApiKey] = useState('');
  const [hasKey, setHasKey] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const keyExists = GeminiApiManager.hasApiKey();
    setHasKey(keyExists);
    onApiKeySet?.(keyExists);
  }, [onApiKeySet]);

  const handleSaveKey = () => {
    if (apiKey.trim()) {
      GeminiApiManager.setApiKey(apiKey.trim());
      setHasKey(true);
      setApiKey('');
      setIsVisible(false);
      onApiKeySet?.(true);
    }
  };

  const handleRemoveKey = () => {
    localStorage.removeItem('gemini_api_key');
    setHasKey(false);
    onApiKeySet?.(false);
  };

  if (hasKey && !isVisible) {
    return (
      <div className="flex items-center gap-2 text-sm text-muted-foreground">
        <CheckCircle className="w-4 h-4 text-green-500" />
        <span>AI Analysis Active</span>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setIsVisible(true)}
          className="h-6 px-2 text-xs"
        >
          Manage
        </Button>
      </div>
    );
  }

  if (!isVisible && !hasKey) {
    return (
      <Button
        variant="outline"
        size="sm"
        onClick={() => setIsVisible(true)}
        className="flex items-center gap-2"
      >
        <Key className="w-4 h-4" />
        Setup AI Analysis
      </Button>
    );
  }

  return (
    <Card className="p-4 space-y-4">
      <div className="flex items-center gap-2">
        <Key className="w-5 h-5 text-primary" />
        <h3 className="font-semibold">Gemini AI Configuration</h3>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setIsVisible(false)}
          className="ml-auto"
        >
          ✕
        </Button>
      </div>

      <Alert>
        <AlertTriangle className="h-4 w-4" />
        <AlertDescription>
          Your API key is stored locally in your browser. For production use, consider using a secure backend.
        </AlertDescription>
      </Alert>

      <div className="space-y-3">
        {!hasKey ? (
          <>
            <Input
              type="password"
              placeholder="Enter your Gemini API key"
              value={apiKey}
              onChange={(e) => setApiKey(e.target.value)}
              className="font-mono text-sm"
            />
            <Button onClick={handleSaveKey} disabled={!apiKey.trim()} className="w-full">
              Save API Key
            </Button>
          </>
        ) : (
          <div className="flex gap-2">
            <Button onClick={handleRemoveKey} variant="destructive" size="sm">
              Remove Key
            </Button>
            <Button onClick={() => setIsVisible(false)} variant="outline" size="sm">
              Done
            </Button>
          </div>
        )}
      </div>
    </Card>
  );
}