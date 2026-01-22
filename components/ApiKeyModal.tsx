import React, { useEffect, useState } from 'react';
import { checkApiKey, promptForApiKey } from '../services/geminiService';

const ApiKeyModal: React.FC = () => {
  const [hasKey, setHasKey] = useState<boolean>(true); // Default to true to avoid flash
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const verifyKey = async () => {
      const exists = await checkApiKey();
      setHasKey(exists);
    };
    verifyKey();
  }, []);

  const handleSelectKey = async () => {
    setLoading(true);
    try {
      await promptForApiKey();
      // Assume success after prompt returns/closes, or we can re-check
      const exists = await checkApiKey();
      setHasKey(exists);
    } catch (e) {
      console.error("Failed to select key", e);
    } finally {
      setLoading(false);
    }
  };

  if (hasKey) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
      <div className="bg-slate-800 border border-slate-700 rounded-xl p-8 max-w-md w-full shadow-2xl text-center">
        <h2 className="text-2xl font-bold text-white mb-4">API Key Required</h2>
        <p className="text-slate-300 mb-6">
          To generate high-quality thumbnails with Gemini Nano Banana Pro, you need to connect your Google Cloud Project.
        </p>
        <p className="text-xs text-slate-400 mb-6">
          This uses the paid <code>gemini-3-pro-image-preview</code> model. 
          <a href="https://ai.google.dev/gemini-api/docs/billing" target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:text-blue-300 ml-1 underline">
            Billing documentation
          </a>
        </p>
        <button
          onClick={handleSelectKey}
          disabled={loading}
          className="w-full bg-blue-600 hover:bg-blue-500 text-white font-semibold py-3 px-4 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
        >
          {loading ? (
            <>
              <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Connecting...
            </>
          ) : (
            "Select API Key"
          )}
        </button>
      </div>
    </div>
  );
};

export default ApiKeyModal;