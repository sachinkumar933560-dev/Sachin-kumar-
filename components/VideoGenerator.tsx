
import React, { useState } from 'react';
import { Send, Loader2, Sparkles, Monitor, Smartphone } from 'lucide-react';
import { startVideoGeneration, pollVideoOperation, fetchVideoBlob, generateVideoPrompt } from '../services/geminiService';
import { GeneratedVideo } from '../types';

interface VideoGeneratorProps {
  onVideoCreated: (video: GeneratedVideo) => void;
}

const VideoGenerator: React.FC<VideoGeneratorProps> = ({ onVideoCreated }) => {
  const [prompt, setPrompt] = useState('');
  const [aspectRatio, setAspectRatio] = useState<'16:9' | '9:16'>('16:9');
  const [isGenerating, setIsGenerating] = useState(false);
  const [statusMessage, setStatusMessage] = useState('');

  const handleGeneratePrompt = async () => {
    if (!prompt) return;
    setIsGenerating(true);
    setStatusMessage('Enhancing your prompt with AI...');
    try {
      const enhanced = await generateVideoPrompt(prompt);
      setPrompt(enhanced);
    } catch (error) {
      console.error(error);
    } finally {
      setIsGenerating(false);
      setStatusMessage('');
    }
  };

  const handleCreateVideo = async () => {
    if (!prompt) return;
    setIsGenerating(true);
    setStatusMessage('Initializing Veo Engine...');

    try {
      let operation = await startVideoGeneration(prompt, aspectRatio);
      setStatusMessage('Directing the scene... this may take 1-2 minutes.');

      while (!operation.done) {
        await new Promise(resolve => setTimeout(resolve, 8000));
        setStatusMessage(getRandomLoadingMessage());
        operation = await pollVideoOperation(operation);
      }

      const downloadLink = operation.response?.generatedVideos?.[0]?.video?.uri;
      if (downloadLink) {
        setStatusMessage('Processing cinematic bytes...');
        const objectUrl = await fetchVideoBlob(downloadLink);
        
        const newVideo: GeneratedVideo = {
          id: Math.random().toString(36).substr(2, 9),
          prompt,
          url: objectUrl,
          createdAt: Date.now(),
          status: 'completed',
          aspectRatio
        };
        onVideoCreated(newVideo);
        setPrompt('');
      }
    } catch (error: any) {
      console.error(error);
      alert(error?.message || 'Generation failed. Ensure you have a paid API key selected.');
    } finally {
      setIsGenerating(false);
      setStatusMessage('');
    }
  };

  const getRandomLoadingMessage = () => {
    const messages = [
      'Simulating lighting physics...',
      'Rendering dynamic textures...',
      'Optimizing frame-by-frame motion...',
      'Applying cinematic color grading...',
      'Polishing visual artifacts...',
      'Almost there! Finalizing the cut...'
    ];
    return messages[Math.floor(Math.random() * messages.length)];
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold">Create New Video</h1>
        <p className="text-gray-400">Transform your imagination into high-quality cinematic video using Google Veo.</p>
      </div>

      <div className="glass p-8 rounded-3xl space-y-6">
        <div className="space-y-4">
          <label className="block text-sm font-semibold text-gray-300">Visual Prompt</label>
          <div className="relative">
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Describe the video you want to generate... e.g. A neon-lit futuristic Tokyo street in the rain, cinematic 4k"
              className="w-full h-32 bg-gray-900/50 border border-white/10 rounded-2xl p-4 focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all resize-none text-gray-200 placeholder:text-gray-600"
              disabled={isGenerating}
            />
            <button
              onClick={handleGeneratePrompt}
              disabled={isGenerating || !prompt}
              className="absolute bottom-4 right-4 flex items-center gap-2 bg-indigo-600/20 hover:bg-indigo-600/40 text-indigo-400 px-4 py-2 rounded-xl border border-indigo-500/30 transition-all text-sm font-medium disabled:opacity-50"
            >
              <Sparkles size={16} />
              AI Enhance
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <label className="block text-sm font-semibold text-gray-300">Aspect Ratio</label>
            <div className="flex gap-4">
              <button
                onClick={() => setAspectRatio('16:9')}
                className={`flex-1 flex items-center justify-center gap-3 py-4 rounded-2xl border transition-all ${
                  aspectRatio === '16:9' 
                    ? 'bg-indigo-600 border-indigo-500 shadow-lg shadow-indigo-600/20 text-white' 
                    : 'bg-gray-900/50 border-white/10 text-gray-400 hover:bg-gray-800'
                }`}
              >
                <Monitor size={20} />
                <span>16:9 Landscape</span>
              </button>
              <button
                onClick={() => setAspectRatio('9:16')}
                className={`flex-1 flex items-center justify-center gap-3 py-4 rounded-2xl border transition-all ${
                  aspectRatio === '9:16' 
                    ? 'bg-indigo-600 border-indigo-500 shadow-lg shadow-indigo-600/20 text-white' 
                    : 'bg-gray-900/50 border-white/10 text-gray-400 hover:bg-gray-800'
                }`}
              >
                <Smartphone size={20} />
                <span>9:16 Portrait</span>
              </button>
            </div>
          </div>

          <div className="flex items-end">
            <button
              onClick={handleCreateVideo}
              disabled={isGenerating || !prompt}
              className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-4 rounded-2xl shadow-xl shadow-indigo-600/30 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3"
            >
              {isGenerating ? (
                <>
                  <Loader2 className="animate-spin" size={24} />
                  <span>Generating...</span>
                </>
              ) : (
                <>
                  <Send size={24} />
                  <span>Generate Video</span>
                </>
              )}
            </button>
          </div>
        </div>

        {isGenerating && (
          <div className="pt-4 animate-pulse">
            <div className="flex justify-between text-sm mb-2">
              <span className="text-indigo-400 font-medium">{statusMessage}</span>
              <span className="text-gray-500 italic">Processing...</span>
            </div>
            <div className="h-2 w-full bg-gray-800 rounded-full overflow-hidden">
              <div className="h-full bg-indigo-600 animate-[loading_10s_ease-in-out_infinite]" style={{ width: '60%' }} />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default VideoGenerator;
