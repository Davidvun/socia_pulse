# SocialPulse 📱
### Cross-Platform Social Media Management App
**React Native (Expo) · iOS · Android · Web**

---

## ✨ Features

| Screen | Description |
|--------|-------------|
| 🏠 **Dashboard** | Overview: total followers, views, engagement across all 4 platforms with sparkline charts |
| 📄 **Posts** | Filter by status & platform. View metrics per post. Edit / delete actions |
| 💬 **Comments** | Inbox for TikTok, Instagram, YouTube & Snapchat. Reply inline with sentiment badges |
| 📊 **Analytics** | Per-platform deep dive: follower growth charts, best posting times, top post |
| ✏️ **Create** | Multi-platform post composer with media type selector, hashtag suggestions, scheduler |

**Platforms supported:** TikTok · Instagram · YouTube · Snapchat

---

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- npm or yarn
- Expo CLI: `npm install -g expo-cli`
- For iOS: Xcode 14+ (macOS only)
- For Android: Android Studio + Android SDK

### Installation

```bash
# 1. Install dependencies
cd socialpulse
npm install

# 2. Start development server
npx expo start

# Options in the Expo CLI:
# Press w → open in web browser
# Press a → open in Android emulator
# Press i → open in iOS simulator
# Scan QR code with Expo Go app on physical device
```

---

## 📱 Running on Devices

### Web (instant, no setup needed)
```bash
npx expo start --web
```

### iOS Simulator (macOS only)
```bash
npx expo start --ios
# Requires Xcode + iOS Simulator installed
```

### Android Emulator
```bash
npx expo start --android
# Requires Android Studio + an AVD (emulator) running
```

### Physical Device
1. Install **Expo Go** from App Store / Google Play
2. Run `npx expo start`
3. Scan the QR code with Expo Go (Android) or Camera app (iOS)

---

## 🏗 Building for Production

### Setup EAS (Expo Application Services)
```bash
npm install -g eas-cli
eas login
eas build:configure
```

### Build Android APK / AAB
```bash
# APK (for testing/sideloading)
eas build --platform android --profile preview

# AAB (for Google Play Store)
eas build --platform android --profile production
```

### Build iOS IPA
```bash
# Requires Apple Developer account ($99/year)
eas build --platform ios --profile production
```

### Build Web
```bash
npx expo export --platform web
# Output in /dist folder - deploy to Netlify, Vercel, etc.
```

---

## 📁 Project Structure

```
socialpulse/
├── App.tsx                    # Root - fonts, providers
├── app.config.ts              # Expo config (name, icons, permissions)
├── eas.json                   # EAS build profiles
├── src/
│   ├── theme/
│   │   └── index.ts           # Colors, typography, spacing, platform configs
│   ├── data/
│   │   └── mock.ts            # Mock data (replace with real API)
│   ├── components/
│   │   └── UI.tsx             # Card, Badge, Sparkline, Button, etc.
│   ├── screens/
│   │   ├── DashboardScreen.tsx
│   │   ├── PostsScreen.tsx
│   │   ├── CommentsScreen.tsx
│   │   ├── AnalyticsScreen.tsx
│   │   └── CreateScreen.tsx
│   └── navigation/
│       └── AppNavigator.tsx   # Bottom tab navigation
└── assets/                    # Icons, splash, images
```

---

## 🔌 Connecting Real APIs

Replace mock data in `src/data/mock.ts` with API calls:

### TikTok
- [TikTok for Developers](https://developers.tiktok.com/)
- Endpoints: `/v2/user/info/`, `/v2/video/list/`, `/v2/research/video/comment/list/`

### Instagram
- [Meta Graph API](https://developers.facebook.com/docs/instagram-api)
- Endpoints: `/me/media`, `/me/insights`, `/{media-id}/comments`

### YouTube
- [YouTube Data API v3](https://developers.google.com/youtube/v3)
- Endpoints: `/channels`, `/videos`, `/commentThreads`

### Snapchat
- [Snap Kit](https://developers.snap.com/snap-kit)
- Endpoints: via Snapchat Marketing API

---

## 🎨 Design System

| Token | Value |
|-------|-------|
| Background | `#080812` |
| Card | `#10101e` |
| Accent | `#6C63FF` |
| Success | `#2DD87C` |
| Font Display | Syne ExtraBold |
| Font Body | DM Sans |

---

## 🔧 Key Dependencies

| Package | Purpose |
|---------|---------|
| `expo` ~50 | Build toolchain |
| `@react-navigation/bottom-tabs` | Bottom tab navigation |
| `expo-linear-gradient` | Gradient UI elements |
| `expo-blur` | iOS blur tab bar |
| `expo-font` + Google Fonts | Syne + DM Sans typography |
| `react-native-safe-area-context` | Safe area insets |
| `react-native-reanimated` | Smooth animations |
| `react-native-gesture-handler` | Touch interactions |

---

## 📦 Deploy Web to Vercel / Netlify

```bash
# Build web
npx expo export --platform web

# Deploy (Vercel)
npx vercel dist/

# Deploy (Netlify)
npx netlify deploy --dir dist/
```

---

## 🧩 Next Steps
- [ ] Integrate OAuth for each platform (TikTok, Meta, Google, Snap)
- [ ] Add real-time notifications via WebSockets or push notifications
- [ ] Implement image/video picker (`expo-image-picker`)
- [ ] Add AI caption suggestions (Claude API)
- [ ] Build team collaboration features
- [ ] Add dark/light theme toggle
- [ ] Integrate payment/subscription (RevenueCat)

---

*Built with React Native + Expo — runs everywhere.*
