
import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import ApiKeyGuard from './components/ApiKeyGuard';
import VideoGenerator from './components/VideoGenerator';
import AutoPilot from './components/AutoPilot';
import { AppView, GeneratedVideo, Post, AutoPilotConfig } from './types';
import { LayoutDashboard, Video, Play, Share2, Heart, Eye, Trash2 } from 'lucide-react';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<AppView>(AppView.DASHBOARD);
  const [videos, setVideos] = useState<GeneratedVideo[]>([]);
  const [posts, setPosts] = useState<Post[]>([]);
  const [autoPilot, setAutoPilot] = useState<AutoPilotConfig>({
    isEnabled: false,
    topic: 'Stunning space exploration journeys',
    frequency: 60,
    platform: 'TikTok'
  });

  // Load from local storage on mount
  useEffect(() => {
    const savedVideos = localStorage.getItem('veloce_videos');
    const savedPosts = localStorage.getItem('veloce_posts');
    const savedAutoPilot = localStorage.getItem('veloce_autopilot');
    
    if (savedVideos) setVideos(JSON.parse(savedVideos));
    if (savedPosts) setPosts(JSON.parse(savedPosts));
    if (savedAutoPilot) setAutoPilot(JSON.parse(savedAutoPilot));
  }, []);

  // Save to local storage on changes
  useEffect(() => {
    localStorage.setItem('veloce_videos', JSON.stringify(videos));
    localStorage.setItem('veloce_posts', JSON.stringify(posts));
    localStorage.setItem('veloce_autopilot', JSON.stringify(autoPilot));
  }, [videos, posts, autoPilot]);

  const handleVideoCreated = (video: GeneratedVideo) => {
    setVideos(prev => [video, ...prev]);
    setCurrentView(AppView.LIBRARY);
  };

  const handlePost = (video: GeneratedVideo) => {
    const newPost: Post = {
      id: Math.random().toString(36).substr(2, 9),
      videoId: video.id,
      caption: `Unveiling the future: ${video.prompt.substring(0, 30)}... #AI #Veloce #Cinematic`,
      postedAt: Date.now(),
      platform: 'TikTok',
      stats: {
        views: Math.floor(Math.random() * 5000),
        likes: Math.floor(Math.random() * 1200),
        shares: Math.floor(Math.random() * 300)
      }
    };
    setPosts(prev => [newPost, ...prev]);
    setCurrentView(AppView.FEED);
  };

  const deleteVideo = (id: string) => {
    setVideos(prev => prev.filter(v => v.id !== id));
  };

  const renderView = () => {
    switch (currentView) {
      case AppView.DASHBOARD:
        return (
          <div className="space-y-8">
            <header className="space-y-2">
              <h1 className="text-4xl font-black tracking-tight">System Dashboard</h1>
              <p className="text-gray-400">Real-time metrics for your AI video campaign.</p>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              {[
                { label: 'Total Videos', value: videos.length, color: 'text-indigo-400' },
                { label: 'Active Posts', value: posts.length, color: 'text-green-400' },
                { label: 'Avg Views', value: posts.length ? Math.floor(posts.reduce((acc, p) => acc + p.stats.views, 0) / posts.length) : 0, color: 'text-pink-400' },
                { label: 'Engagement Rate', value: posts.length ? '12.4%' : '0%', color: 'text-amber-400' },
              ].map((stat, i) => (
                <div key={i} className="glass p-6 rounded-3xl border-l-4 border-l-indigo-500">
                  <p className="text-sm font-bold text-gray-500 uppercase tracking-widest">{stat.label}</p>
                  <p className={`text-3xl font-black mt-2 ${stat.color}`}>{stat.value}</p>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="glass p-8 rounded-3xl space-y-6">
                <h3 className="text-xl font-bold flex items-center gap-2">
                  <Play size={20} className="text-indigo-400" /> Recent Generations
                </h3>
                <div className="space-y-4">
                  {videos.slice(0, 3).map(v => (
                    <div key={v.id} className="flex items-center gap-4 p-4 bg-gray-900/40 rounded-2xl border border-white/5">
                      <video src={v.url} className="w-20 h-20 object-cover rounded-lg bg-black" />
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-white truncate">{v.prompt}</p>
                        <p className="text-xs text-gray-500">{new Date(v.createdAt).toLocaleString()}</p>
                      </div>
                    </div>
                  ))}
                  {videos.length === 0 && <p className="text-center text-gray-500 py-8">No videos generated yet.</p>}
                </div>
              </div>

              <div className="glass p-8 rounded-3xl space-y-6">
                <h3 className="text-xl font-bold flex items-center gap-2">
                  <Share2 size={20} className="text-green-400" /> Active Auto-Pilot
                </h3>
                <div className="p-6 bg-indigo-600/10 border border-indigo-500/20 rounded-3xl">
                  <div className="flex justify-between items-center mb-4">
                    <span className="text-sm font-bold uppercase tracking-wider text-indigo-400">Current Theme</span>
                    <span className={`px-3 py-1 rounded-full text-xs font-bold ${autoPilot.isEnabled ? 'bg-green-500/20 text-green-400' : 'bg-gray-700 text-gray-400'}`}>
                      {autoPilot.isEnabled ? 'ON' : 'OFF'}
                    </span>
                  </div>
                  <p className="text-lg font-medium text-white mb-6">"{autoPilot.topic}"</p>
                  <div className="flex gap-4">
                    <button 
                      onClick={() => setCurrentView(AppView.AUTOPILOT)}
                      className="flex-1 bg-white/5 hover:bg-white/10 text-white font-bold py-3 rounded-xl transition-all"
                    >
                      Config Rules
                    </button>
                    <button 
                      onClick={() => setCurrentView(AppView.CREATE)}
                      className="flex-1 bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-3 rounded-xl shadow-lg shadow-indigo-600/20 transition-all"
                    >
                      Instant Gen
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      case AppView.CREATE:
        return <VideoGenerator onVideoCreated={handleVideoCreated} />;
      case AppView.AUTOPILOT:
        return <AutoPilot config={autoPilot} onUpdate={setAutoPilot} />;
      case AppView.LIBRARY:
        return (
          <div className="space-y-8 animate-in fade-in duration-500">
            <header className="flex justify-between items-center">
              <div>
                <h1 className="text-3xl font-bold">Creative Library</h1>
                <p className="text-gray-400">All your AI-generated cinematics in one place.</p>
              </div>
              <button 
                onClick={() => setCurrentView(AppView.CREATE)}
                className="bg-indigo-600 px-6 py-3 rounded-xl font-bold hover:bg-indigo-500 transition-all"
              >
                + New Asset
              </button>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {videos.map(v => (
                <div key={v.id} className="glass rounded-3xl overflow-hidden group border-white/5 hover:border-indigo-500/50 transition-all">
                  <div className={`aspect-video w-full bg-black relative overflow-hidden ${v.aspectRatio === '9:16' ? 'aspect-[9/16]' : ''}`}>
                    <video 
                      src={v.url} 
                      className="w-full h-full object-cover" 
                      controls 
                      loop
                    />
                  </div>
                  <div className="p-6 space-y-4">
                    <p className="text-sm text-gray-300 line-clamp-2 italic">"{v.prompt}"</p>
                    <div className="flex gap-3">
                      <button 
                        onClick={() => handlePost(v)}
                        className="flex-1 bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-bold py-2 rounded-xl transition-all flex items-center justify-center gap-2"
                      >
                        <Share2 size={16} /> Post Social
                      </button>
                      <button 
                        onClick={() => deleteVideo(v.id)}
                        className="w-10 h-10 bg-red-500/10 hover:bg-red-500/20 text-red-400 rounded-xl transition-all flex items-center justify-center border border-red-500/20"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
              {videos.length === 0 && (
                <div className="col-span-full py-20 text-center glass rounded-3xl">
                  <Video size={48} className="mx-auto text-gray-700 mb-4" />
                  <p className="text-gray-500">Your library is empty. Start generating!</p>
                </div>
              )}
            </div>
          </div>
        );
      case AppView.FEED:
        return (
          <div className="max-w-2xl mx-auto space-y-8 animate-in fade-in duration-500">
            <header>
              <h1 className="text-3xl font-bold">Live Social Feed</h1>
              <p className="text-gray-400">Simulating engagement performance for your posts.</p>
            </header>

            <div className="space-y-12">
              {posts.map(p => {
                const v = videos.find(vid => vid.id === p.videoId);
                if (!v) return null;
                return (
                  <div key={p.id} className="glass rounded-[2rem] overflow-hidden">
                    <div className="p-6 flex items-center gap-4">
                      <div className="w-10 h-10 bg-gradient-to-tr from-indigo-600 to-purple-600 rounded-full border-2 border-indigo-500/20" />
                      <div>
                        <p className="font-bold text-white">Veloce_Official</p>
                        <p className="text-xs text-gray-500">AI Managed • {new Date(p.postedAt).toLocaleTimeString()}</p>
                      </div>
                    </div>
                    <div className={`w-full bg-black flex items-center justify-center ${v.aspectRatio === '9:16' ? 'aspect-[9/16]' : 'aspect-video'}`}>
                      <video src={v.url} className="max-h-full max-w-full" controls loop autoPlay muted />
                    </div>
                    <div className="p-8 space-y-6">
                      <div className="flex items-center gap-8">
                        <div className="flex items-center gap-2 text-pink-400">
                          <Heart size={24} /> <span className="font-bold">{p.stats.likes.toLocaleString()}</span>
                        </div>
                        <div className="flex items-center gap-2 text-indigo-400">
                          <Eye size={24} /> <span className="font-bold">{p.stats.views.toLocaleString()}</span>
                        </div>
                        <div className="flex items-center gap-2 text-green-400">
                          <Share2 size={24} /> <span className="font-bold">{p.stats.shares.toLocaleString()}</span>
                        </div>
                      </div>
                      <p className="text-gray-300 leading-relaxed text-lg">
                        {p.caption}
                      </p>
                    </div>
                  </div>
                );
              })}
              {posts.length === 0 && (
                <div className="text-center py-20 glass rounded-3xl">
                  <Play size={48} className="mx-auto text-gray-700 mb-4" />
                  <p className="text-gray-500">No active posts. Go to Library to post your creations.</p>
                </div>
              )}
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <ApiKeyGuard>
      <div className="flex min-h-screen bg-slate-950 text-gray-100 overflow-x-hidden">
        <Sidebar currentView={currentView} onViewChange={setCurrentView} />
        
        <main className="flex-1 ml-64 p-10 max-w-7xl mx-auto w-full transition-all duration-300">
          <div className="fixed top-0 left-64 right-0 h-32 bg-gradient-to-b from-slate-950 to-transparent pointer-events-none z-10" />
          <div className="relative z-0 mt-8 pb-20">
            {renderView()}
          </div>
        </main>
      </div>
    </ApiKeyGuard>
  );
};

export default App;
