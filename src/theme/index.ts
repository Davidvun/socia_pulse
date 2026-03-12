import { Dimensions, Platform } from 'react-native';

export const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');
export const IS_WEB = Platform.OS === 'web';
export const IS_IOS = Platform.OS === 'ios';

// ─── COLORS ─────────────────────────────────────────────────────────────────
export const Colors = {
  // Base
  bg: '#080812',
  bgCard: '#10101e',
  bgElevated: '#16162a',
  bgInput: '#0c0c1a',

  // Borders
  border: '#1e1e36',
  borderLight: '#2a2a44',

  // Text
  textPrimary: '#f0f0ff',
  textSecondary: '#8888aa',
  textMuted: '#44445a',

  // Accent
  accent: '#6C63FF',
  accentLight: '#8B84FF',
  accentDim: '#6C63FF22',

  // Status
  success: '#2DD87C',
  warning: '#F5A623',
  danger: '#FF4B6E',
  info: '#4BC8FF',

  // Platforms
  tiktok: {
    primary: '#FE2C55',
    secondary: '#25F4EE',
    bg: '#010101',
    gradient: ['#FE2C5522', '#25F4EE11'],
  },
  instagram: {
    primary: '#E1306C',
    secondary: '#FCAF45',
    bg: '#121212',
    gradient: ['#833AB422', '#FD1D1D22', '#FCAF4511'],
  },
  youtube: {
    primary: '#FF0000',
    secondary: '#FF4444',
    bg: '#0F0F0F',
    gradient: ['#FF000022', '#FF444411'],
  },
  snapchat: {
    primary: '#FFFC00',
    secondary: '#FFD700',
    bg: '#0A0A0A',
    gradient: ['#FFFC0022', '#FFD70011'],
  },
};

// ─── TYPOGRAPHY ──────────────────────────────────────────────────────────────
export const Typography = {
  display: {
    fontFamily: 'Syne_800ExtraBold',
    fontSize: 32,
    color: Colors.textPrimary,
    letterSpacing: -0.5,
  },
  heading: {
    fontFamily: 'Syne_700Bold',
    fontSize: 22,
    color: Colors.textPrimary,
    letterSpacing: -0.3,
  },
  subheading: {
    fontFamily: 'Syne_600SemiBold',
    fontSize: 16,
    color: Colors.textPrimary,
  },
  label: {
    fontFamily: 'DMSans_700Bold',
    fontSize: 11,
    color: Colors.textSecondary,
    letterSpacing: 1.2,
    textTransform: 'uppercase' as const,
  },
  body: {
    fontFamily: 'DMSans_400Regular',
    fontSize: 14,
    color: Colors.textSecondary,
    lineHeight: 22,
  },
  bodyMedium: {
    fontFamily: 'DMSans_500Medium',
    fontSize: 14,
    color: Colors.textPrimary,
  },
  caption: {
    fontFamily: 'DMSans_400Regular',
    fontSize: 11,
    color: Colors.textMuted,
  },
  number: {
    fontFamily: 'Syne_700Bold',
    fontSize: 24,
    color: Colors.textPrimary,
    letterSpacing: -0.5,
  },
};

// ─── SPACING ─────────────────────────────────────────────────────────────────
export const Spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

// ─── BORDER RADIUS ───────────────────────────────────────────────────────────
export const Radius = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  full: 999,
};

// ─── SHADOWS ─────────────────────────────────────────────────────────────────
export const Shadows = {
  card: {
    shadowColor: '#6C63FF',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 20,
    elevation: 5,
  },
  glow: {
    shadowColor: '#6C63FF',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.4,
    shadowRadius: 20,
    elevation: 10,
  },
};

// ─── PLATFORM META ───────────────────────────────────────────────────────────
export const PLATFORMS = {
  tiktok: {
    id: 'tiktok',
    name: 'TikTok',
    icon: '🎵',
    color: Colors.tiktok.primary,
    gradient: Colors.tiktok.gradient,
  },
  instagram: {
    id: 'instagram',
    name: 'Instagram',
    icon: '📸',
    color: Colors.instagram.primary,
    gradient: Colors.instagram.gradient,
  },
  youtube: {
    id: 'youtube',
    name: 'YouTube',
    icon: '▶',
    color: Colors.youtube.primary,
    gradient: Colors.youtube.gradient,
  },
  snapchat: {
    id: 'snapchat',
    name: 'Snapchat',
    icon: '👻',
    color: Colors.snapchat.primary,
    gradient: Colors.snapchat.gradient,
  },
};

export type PlatformKey = keyof typeof PLATFORMS;
