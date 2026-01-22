import React, { useState } from 'react';
import ThumbnailForm from './components/ThumbnailForm';
import ThumbnailGallery from './components/ThumbnailGallery';
import ApiKeyModal from './components/ApiKeyModal';
import { ThumbnailRequest, GeneratedThumbnail } from './types';
import { generateThumbnail } from './services/geminiService';

const App: React.FC = () => {
  const [thumbnails, setThumbnails] = useState<GeneratedThumbnail[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async (request: ThumbnailRequest) => {
    setIsGenerating(true);
    setThumbnails([]); // Clear previous results
    setError(null);

    // We want to generate 3 variations. 
    // Gemini calls are independent, so we run them. 
    // We can run them concurrently or sequentially.
    // For better feedback, we can add them to the state as they finish.
    
    const VARIATION_COUNT = 3;
    let successCount = 0;

    // Use a loop to trigger requests. We don't await Promise.all so UI updates progressively.
    const promises = Array.from({ length: VARIATION_COUNT }).map(async (_, index) => {
      try {
        // Slight delay between requests to avoid potential rate limits or exact seed duplication if logic allows
        await new Promise(resolve => setTimeout(resolve, index * 200)); 
        
        const result = await generateThumbnail(request);
        setThumbnails(prev => [...prev, result]);
        successCount++;
      } catch (e) {
        console.error(`Failed to generate variation ${index + 1}`, e);
        // Don't set global error immediately unless all fail
      }
    });

    try {
      await Promise.allSettled(promises);
      if (successCount === 0) {
        setError("Failed to generate thumbnails. Please check your API key and try again.");
      }
    } catch (e) {
      setError("An unexpected error occurred.");
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0f172a] text-slate-200 selection:bg-blue-500/30">
      <ApiKeyModal />
      
      {/* Header */}
      <header className="border-b border-slate-800 bg-slate-900/50 backdrop-blur-lg sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-bold">
              AI
            </div>
            <h1 className="text-xl font-bold tracking-tight text-white">
              ThumbGen <span className="text-blue-400">Studio</span>
            </h1>
          </div>
          <div className="text-xs font-medium text-slate-500 border border-slate-800 rounded-full px-3 py-1 bg-slate-900">
            Powered by Gemini Nano Banana
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left Panel: Controls */}
          <div className="lg:col-span-5 xl:col-span-4 space-y-6">
            <div className="prose prose-invert">
              <h2 className="text-3xl font-extrabold text-white">
                Create Viral Thumbnails
              </h2>
              <p className="text-slate-400">
                Upload your selfie, choose your vibe, and let AI design high-CTR thumbnails in seconds.
              </p>
            </div>
            
            <ThumbnailForm onSubmit={handleGenerate} isGenerating={isGenerating} />
            
            {error && (
              <div className="p-4 bg-red-900/20 border border-red-900/50 rounded-xl text-red-200 text-sm">
                {error}
              </div>
            )}
          </div>

          {/* Right Panel: Results */}
          <div className="lg:col-span-7 xl:col-span-8">
            <ThumbnailGallery thumbnails={thumbnails} isGenerating={isGenerating} />
          </div>

        </div>
      </main>
    </div>
  );
};

export default App;