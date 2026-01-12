
export enum AppView {
  DASHBOARD = 'DASHBOARD',
  CREATE = 'CREATE',
  LIBRARY = 'LIBRARY',
  FEED = 'FEED',
  AUTOPILOT = 'AUTOPILOT'
}

export interface GeneratedVideo {
  id: string;
  prompt: string;
  url: string;
  createdAt: number;
  status: 'pending' | 'completed' | 'failed';
  thumbnailUrl?: string;
  aspectRatio: '16:9' | '9:16';
}

export interface Post {
  id: string;
  videoId: string;
  caption: string;
  postedAt: number;
  platform: 'TikTok' | 'Instagram' | 'YouTube';
  stats: {
    views: number;
    likes: number;
    shares: number;
  };
}

export interface AutoPilotConfig {
  isEnabled: boolean;
  topic: string;
  frequency: number; // in minutes
  lastRun?: number;
  platform: 'TikTok' | 'Instagram' | 'YouTube';
}
