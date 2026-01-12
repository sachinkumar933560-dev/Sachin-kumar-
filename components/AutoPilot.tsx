
import React, { useState } from 'react';
import { Zap, Clock, Target, Play, Pause, AlertCircle, Share2, Instagram, Youtube, Video } from 'lucide-react';
import { AutoPilotConfig } from '../types';

interface AutoPilotProps {
  config: AutoPilotConfig;
  onUpdate: (config: AutoPilotConfig) => void;
}

const AutoPilot: React.FC<AutoPilotProps> = ({ config, onUpdate }) => {
  const [localTopic, setLocalTopic] = useState(config.topic);

  const toggleAutoPilot = () => {
    onUpdate({ ...config, isEnabled: !config.isEnabled });
  };

  const platforms: { id: 'TikTok' | 'Instagram' | 'YouTube'; icon: any; color: string }[] = [
    { id: 'TikTok', icon: Video, color: 'hover:border-pink-500/50' },
    { id: 'Instagram', icon: Instagram, color: 'hover:border-purple-500/50' },
    { id: 'YouTube', icon: Youtube, color: 'hover:border-red-500/50' },
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4">
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <h1 className="text-3xl font-bold">Auto-Pilot</h1>
          <p className="text-gray-400">Set themes and let AI handle content generation and posting on a schedule.</p>
        </div>
        <button
          onClick={toggleAutoPilot}
          className={`flex items-center gap-3 px-8 py-4 rounded-2xl font-bold text-lg transition-all shadow-xl ${
            config.isEnabled 
              ? 'bg-red-500/10 text-red-400 border border-red-500/30 hover:bg-red-500/20' 
              : 'bg-green-600 hover:bg-green-500 text-white shadow-green-600/20'
          }`}
        >
          {config.isEnabled ? (
            <>
              <Pause size={24} /> Stop Auto-Pilot
            </>
          ) : (
            <>
              <Play size={24} /> Activate Auto-Pilot
            </>
          )}
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="glass p-8 rounded-3xl space-y-6">
          <div className="flex items-center gap-3 text-indigo-400">
            <Target size={24} />
            <h3 className="text-xl font-bold">Campaign Theme</h3>
          </div>
          <p className="text-sm text-gray-400">The core topic used by AI to brainstorm video prompts.</p>
          <textarea
            value={localTopic}
            onChange={(e) => setLocalTopic(e.target.value)}
            onBlur={() => onUpdate({ ...config, topic: localTopic })}
            placeholder="e.g. Cyberpunk cityscapes, minimalist architectural designs, or nature meditation"
            className="w-full h-32 bg-gray-900/50 border border-white/10 rounded-2xl p-4 text-gray-200 placeholder:text-gray-600 focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
          />
        </div>

        <div className="glass p-8 rounded-3xl space-y-6 flex flex-col justify-between">
          <div className="space-y-6">
            <div className="flex items-center gap-3 text-indigo-400">
              <Share2 size={24} />
              <h3 className="text-xl font-bold">Target Platform</h3>
            </div>
            <p className="text-sm text-gray-400">Choose where the AI will simulate its presence.</p>
            <div className="grid grid-cols-3 gap-3">
              {platforms.map((p) => (
                <button
                  key={p.id}
                  onClick={() => onUpdate({ ...config, platform: p.id })}
                  className={`flex flex-col items-center justify-center gap-2 p-4 rounded-2xl border transition-all ${
                    config.platform === p.id
                      ? 'bg-indigo-600/20 border-indigo-500 text-white'
                      : `bg-gray-900/30 border-white/5 text-gray-500 ${p.color}`
                  }`}
                >
                  <p.icon size={20} className={config.platform === p.id ? 'text-indigo-400' : ''} />
                  <span className="text-xs font-bold uppercase tracking-wider">{p.id}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="glass p-8 rounded-3xl space-y-6">
          <div className="flex items-center gap-3 text-indigo-400">
            <Clock size={24} />
            <h3 className="text-xl font-bold">Posting Frequency</h3>
          </div>
          <div className="space-y-4">
            <label className="block text-sm text-gray-400">Generate every:</label>
            <div className="flex items-center gap-4">
              <input
                type="range"
                min="10"
                max="1440"
                step="10"
                value={config.frequency}
                onChange={(e) => onUpdate({ ...config, frequency: parseInt(e.target.value) })}
                className="flex-1 accent-indigo-600 h-1.5 bg-gray-800 rounded-lg appearance-none cursor-pointer"
              />
              <span className="text-xl font-mono text-indigo-400 font-bold w-24 text-right">
                {config.frequency < 60 
                  ? `${config.frequency}m` 
                  : `${Math.floor(config.frequency / 60)}h ${config.frequency % 60}m`}
              </span>
            </div>
          </div>
        </div>

        <div className="p-8 bg-indigo-500/5 border border-indigo-500/10 rounded-3xl flex flex-col justify-center gap-4">
          <div className="flex items-start gap-3">
            <AlertCircle className="text-indigo-400 shrink-0" size={24} />
            <div className="space-y-1">
              <h4 className="font-bold text-indigo-200">System Automation Logic</h4>
              <p className="text-xs text-indigo-200/60 leading-relaxed">
                Veloce will use Gemini 3 Pro to craft trending hooks based on your theme, generate visuals via Veo 3.1, and optimize metadata for your selected {config.platform} audience.
              </p>
            </div>
          </div>
        </div>
      </div>

      {config.isEnabled && (
        <div className="glass p-8 rounded-3xl border-indigo-500/30 flex items-center justify-between">
          <div className="flex items-center gap-6">
            <div className="relative">
              <div className="w-16 h-16 rounded-full border-4 border-indigo-500/20 border-t-indigo-500 animate-spin" />
              <Zap className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-indigo-400" size={20} />
            </div>
            <div>
              <h4 className="text-lg font-bold text-white uppercase tracking-tight">AI Engine Pulse: Active</h4>
              <p className="text-indigo-400 text-sm animate-pulse-slow font-medium">Monitoring {config.platform} trends for next generation...</p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-xs text-gray-500 uppercase tracking-[0.2em] font-black">System Status</p>
            <p className="text-xl font-mono text-green-400 font-bold">OPERATIONAL</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default AutoPilot;
