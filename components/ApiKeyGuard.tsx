
import React, { useEffect, useState } from 'react';
import { Key, ShieldAlert, ExternalLink } from 'lucide-react';

interface ApiKeyGuardProps {
  children: React.ReactNode;
}

const ApiKeyGuard: React.FC<ApiKeyGuardProps> = ({ children }) => {
  const [hasKey, setHasKey] = useState<boolean | null>(null);

  useEffect(() => {
    checkKey();
  }, []);

  const checkKey = async () => {
    if (window.aistudio) {
      const selected = await window.aistudio.hasSelectedApiKey();
      setHasKey(selected);
    } else {
      setHasKey(true); // Fallback for local dev if needed
    }
  };

  const handleSelectKey = async () => {
    if (window.aistudio) {
      await window.aistudio.openSelectKey();
      setHasKey(true); // Assume success per guidelines
    }
  };

  if (hasKey === null) return null;

  if (!hasKey) {
    return (
      <div className="fixed inset-0 bg-slate-950 z-[100] flex items-center justify-center p-4">
        <div className="max-w-md w-full glass p-8 rounded-3xl text-center space-y-6">
          <div className="w-16 h-16 bg-indigo-600/20 rounded-2xl flex items-center justify-center mx-auto">
            <Key className="text-indigo-500" size={32} />
          </div>
          <div className="space-y-2">
            <h2 className="text-2xl font-bold">API Key Required</h2>
            <p className="text-gray-400">
              To use Google Veo video generation, you must select an API key from a paid GCP project.
            </p>
          </div>
          
          <div className="flex flex-col gap-3">
            <button
              onClick={handleSelectKey}
              className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-semibold py-3 px-6 rounded-xl transition-all shadow-lg shadow-indigo-600/20"
            >
              Select API Key
            </button>
            <a 
              href="https://ai.google.dev/gemini-api/docs/billing" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 text-sm text-gray-500 hover:text-indigo-400 transition-colors"
            >
              Learn about billing <ExternalLink size={14} />
            </a>
          </div>

          <div className="bg-amber-500/10 border border-amber-500/20 p-4 rounded-xl flex items-start gap-3 text-left">
            <ShieldAlert className="text-amber-500 shrink-0" size={20} />
            <p className="text-xs text-amber-200/80">
              Note: Video generation requires a paid tier API key. Free tier keys do not support the Veo API.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return <>{children}</>;
};

export default ApiKeyGuard;
