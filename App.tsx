
import React, { useState, useCallback } from 'react';
import { generateImage } from './services/geminiService';
import TextInput from './components/TextInput';
import Button from './components/Button';
import Spinner from './components/Spinner';
import ErrorDisplay from './components/ErrorDisplay';
import ImageDisplay from './components/ImageDisplay';

const App: React.FC = () => {
  const [prompt, setPrompt] = useState<string>('');
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerateImage = useCallback(async () => {
    if (!prompt.trim()) {
      setError('Please enter a prompt.');
      return;
    }

    setLoading(true);
    setError(null);
    setImageUrl(null);

    try {
      const base64Image = await generateImage(prompt);
      if (base64Image) {
        const url = `data:image/jpeg;base64,${base64Image}`;
        setImageUrl(url);
      } else {
        throw new Error('Image generation returned no data.');
      }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'An unknown error occurred.';
      setError(`Failed to generate image: ${errorMessage}`);
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [prompt]);

  return (
    <div className="min-h-screen bg-gray-900 text-white flex flex-col items-center justify-center p-4 font-sans">
      <div className="w-full max-w-2xl mx-auto">
        <header className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600">
            Gemini Image Generator
          </h1>
          <p className="text-gray-400 mt-2">
            Turn your ideas into stunning visuals with the power of Gemini.
          </p>
        </header>

        <main className="bg-gray-800 rounded-lg shadow-2xl p-6 md:p-8 space-y-6">
          <div className="flex flex-col md:flex-row gap-4">
            <TextInput
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="e.g., A futuristic city skyline at sunset"
              disabled={loading}
              onKeyPress={(e) => {
                if(e.key === 'Enter' && !loading) {
                  handleGenerateImage();
                }
              }}
            />
            <Button
              onClick={handleGenerateImage}
              disabled={loading || !prompt}
            >
              {loading ? <Spinner /> : 'Generate'}
            </Button>
          </div>

          <div className="mt-6 min-h-[400px] flex items-center justify-center bg-gray-700/50 rounded-lg border-2 border-dashed border-gray-600">
            {loading ? (
              <div className="text-center">
                <Spinner large={true} />
                <p className="mt-4 text-gray-400">Generating your masterpiece...</p>
              </div>
            ) : error ? (
              <ErrorDisplay message={error} />
            ) : (
              <ImageDisplay imageUrl={imageUrl} />
            )}
          </div>
        </main>
        
        <footer className="text-center mt-8 text-gray-500 text-sm">
          <p>Powered by Google Gemini</p>
        </footer>
      </div>
    </div>
  );
};

export default App;
