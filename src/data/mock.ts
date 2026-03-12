import { PlatformKey } from '../theme';

// ─── ANALYTICS ───────────────────────────────────────────────────────────────
export const analyticsData: Record<PlatformKey, {
  followers: string;
  followersRaw: number;
  growth: string;
  growthPositive: boolean;
  reach: string;
  engagement: string;
  views: string;
  posts: number;
  bestTime: string;
  bestDay: string;
  weeklyFollowers: number[];
  weeklyViews: number[];
  weeklyEngagement: number[];
}> = {
  tiktok: {
    followers: '284.6K', followersRaw: 284600,
    growth: '+12.4%', growthPositive: true,
    reach: '2.4M', engagement: '8.7%', views: '12.8M', posts: 142,
    bestTime: '7pm – 9pm', bestDay: 'Friday',
    weeklyFollowers: [18200, 24500, 19800, 32100, 28700, 41200, 36400],
    weeklyViews: [450000, 620000, 380000, 890000, 710000, 1020000, 880000],
    weeklyEngagement: [7.2, 8.1, 6.9, 9.4, 8.8, 10.2, 9.1],
  },
  instagram: {
    followers: '156.2K', followersRaw: 156200,
    growth: '+5.2%', growthPositive: true,
    reach: '890K', engagement: '4.3%', views: '3.2M', posts: 98,
    bestTime: '12pm – 2pm', bestDay: 'Wednesday',
    weeklyFollowers: [8200, 9500, 7800, 12100, 10700, 14200, 13400],
    weeklyViews: [120000, 148000, 95000, 180000, 162000, 220000, 195000],
    weeklyEngagement: [3.8, 4.2, 3.5, 5.1, 4.7, 5.4, 4.9],
  },
  youtube: {
    followers: '421.3K', followersRaw: 421300,
    growth: '+8.9%', growthPositive: true,
    reach: '5.6M', engagement: '6.1%', views: '28.4M', posts: 67,
    bestTime: '6pm – 8pm', bestDay: 'Saturday',
    weeklyFollowers: [32100, 28900, 41500, 46700, 38400, 52900, 48200],
    weeklyViews: [1200000, 980000, 1450000, 1670000, 1340000, 1890000, 1560000],
    weeklyEngagement: [5.4, 4.9, 6.2, 6.8, 5.7, 7.1, 6.5],
  },
  snapchat: {
    followers: '89.4K', followersRaw: 89400,
    growth: '+3.1%', growthPositive: true,
    reach: '340K', engagement: '2.8%', views: '1.1M', posts: 203,
    bestTime: '8pm – 10pm', bestDay: 'Sunday',
    weeklyFollowers: [4200, 5100, 3800, 6400, 5700, 8200, 6900],
    weeklyViews: [45000, 62000, 38000, 81000, 71000, 102000, 88000],
    weeklyEngagement: [2.1, 2.6, 1.9, 3.2, 2.9, 3.8, 3.1],
  },
};

// ─── POSTS ───────────────────────────────────────────────────────────────────
export interface Post {
  id: string;
  platform: PlatformKey;
  content: string;
  thumbnail: string;
  timeLabel: string;
  status: 'published' | 'scheduled' | 'draft';
  likes: number;
  comments: number;
  shares: number;
  views: number;
  saves?: number;
}

export const posts: Post[] = [
  {
    id: '1', platform: 'tiktok',
    content: 'Morning routine that completely changed my life 🌅 #wellness #morning #productivity',
    thumbnail: '🌅', timeLabel: '2 hours ago', status: 'published',
    likes: 14200, comments: 892, shares: 3100, views: 245000,
  },
  {
    id: '2', platform: 'instagram',
    content: 'Golden hour magic ✨ Drop a ❤️ if you love sunsets! Shot on Canon R5.',
    thumbnail: '🌇', timeLabel: '5 hours ago', status: 'published',
    likes: 8300, comments: 234, shares: 780, views: 62000, saves: 4200,
  },
  {
    id: '3', platform: 'youtube',
    content: 'I tried 30 days of cold showers — here\'s what actually happened to my body',
    thumbnail: '🚿', timeLabel: '1 day ago', status: 'published',
    likes: 22100, comments: 1540, shares: 4200, views: 890000,
  },
  {
    id: '4', platform: 'snapchat',
    content: 'Behind the scenes of our biggest photoshoot yet! 🎬',
    thumbnail: '🎬', timeLabel: '3 hours ago', status: 'published',
    likes: 4100, comments: 102, shares: 340, views: 31000,
  },
  {
    id: '5', platform: 'tiktok',
    content: 'Packing for Bali in under 2 minutes 🌴 #travel #minimalism #digitalnomad',
    thumbnail: '🌴', timeLabel: 'Tomorrow, 10:00 AM', status: 'scheduled',
    likes: 0, comments: 0, shares: 0, views: 0,
  },
  {
    id: '6', platform: 'instagram',
    content: 'New collection dropping soon 🔥 The wait is almost over... Stay tuned!',
    thumbnail: '🔥', timeLabel: 'Draft', status: 'draft',
    likes: 0, comments: 0, shares: 0, views: 0,
  },
  {
    id: '7', platform: 'youtube',
    content: 'FULL DAY of eating as a pro athlete — what 5000 calories looks like',
    thumbnail: '🥗', timeLabel: 'Friday, 6:00 PM', status: 'scheduled',
    likes: 0, comments: 0, shares: 0, views: 0,
  },
];

// ─── COMMENTS ────────────────────────────────────────────────────────────────
export interface Comment {
  id: string;
  platform: PlatformKey;
  postTitle: string;
  username: string;
  handle: string;
  avatarInitial: string;
  avatarColor: string;
  text: string;
  timeLabel: string;
  likes: number;
  replied: boolean;
  sentiment: 'positive' | 'neutral' | 'negative';
}

export const comments: Comment[] = [
  {
    id: '1', platform: 'tiktok', postTitle: 'Morning routine video',
    username: 'Sarah Chen', handle: '@sarah_fitness', avatarInitial: 'S', avatarColor: '#FF6B9D',
    text: 'This completely transformed my productivity! I\'ve been following this for 2 weeks and the difference is unreal. Thank you so much 🙏',
    timeLabel: '1 hour ago', likes: 342, replied: false, sentiment: 'positive',
  },
  {
    id: '2', platform: 'instagram', postTitle: 'Golden hour shot',
    username: 'Marco Visual', handle: '@marco.visual', avatarInitial: 'M', avatarColor: '#4BC8FF',
    text: 'The composition here is absolutely stunning. The way you captured that light... What camera setup did you use for this?',
    timeLabel: '2 hours ago', likes: 89, replied: true, sentiment: 'positive',
  },
  {
    id: '3', platform: 'youtube', postTitle: '30 days cold showers',
    username: 'HealthGuru99', handle: '@healthguru99', avatarInitial: 'H', avatarColor: '#2DD87C',
    text: 'Started my cold shower challenge today because of this video! Day 1 complete. Will update in 30 days!',
    timeLabel: '3 hours ago', likes: 567, replied: false, sentiment: 'positive',
  },
  {
    id: '4', platform: 'tiktok', postTitle: 'Morning routine video',
    username: 'Mindset Daily', handle: '@mindset.daily', avatarInitial: 'D', avatarColor: '#F5A623',
    text: 'Can you please do a longer version of this with timestamps? I need more details on the journaling part specifically 🙌',
    timeLabel: '4 hours ago', likes: 123, replied: false, sentiment: 'neutral',
  },
  {
    id: '5', platform: 'youtube', postTitle: '30 days cold showers',
    username: 'WellnessJen', handle: '@wellness_jen', avatarInitial: 'W', avatarColor: '#6C63FF',
    text: 'I\'ve been doing cold showers for 60 days now and the mental clarity improvement is absolutely real. Great video!',
    timeLabel: '5 hours ago', likes: 891, replied: true, sentiment: 'positive',
  },
  {
    id: '6', platform: 'snapchat', postTitle: 'BTS photoshoot',
    username: 'Photo Life', handle: '@photolife_art', avatarInitial: 'P', avatarColor: '#FF4B6E',
    text: 'The lighting setup is insane! Are those Profoto lights? The way shadows fall is perfect.',
    timeLabel: '1 hour ago', likes: 44, replied: false, sentiment: 'positive',
  },
  {
    id: '7', platform: 'instagram', postTitle: 'Golden hour shot',
    username: 'Urban Frames', handle: '@urbanframes', avatarInitial: 'U', avatarColor: '#25F4EE',
    text: 'Not sure this edit does the scene justice tbh. The original RAW probably looks way better without all this processing.',
    timeLabel: '6 hours ago', likes: 12, replied: false, sentiment: 'negative',
  },
];

// ─── DASHBOARD TOTALS ────────────────────────────────────────────────────────
export const dashboardTotals = {
  totalFollowers: '951.5K',
  totalFollowersGrowth: '+7.8%',
  totalViews: '45.5M',
  totalViewsGrowth: '+14.2%',
  avgEngagement: '5.5%',
  avgEngagementGrowth: '+1.2%',
  postsThisWeek: 12,
  pendingComments: 4,
};
