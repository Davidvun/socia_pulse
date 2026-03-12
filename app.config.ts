import { ExpoConfig, ConfigContext } from 'expo/config';

export default ({ config }: ConfigContext): ExpoConfig => ({
  ...config,
  name: 'SocialPulse',
  slug: 'socialpulse',
  version: '1.0.0',
  orientation: 'portrait',
  icon: './assets/icon.png',
  userInterfaceStyle: 'dark',
  splash: {
    image: './assets/splash.png',
    resizeMode: 'contain',
    backgroundColor: '#080812'
  },
  assetBundlePatterns: ['**/*'],
  ios: {
    supportsTablet: true,
    bundleIdentifier: 'com.yourcompany.socialpulse',
    buildNumber: '1'
  },
  android: {
    adaptiveIcon: {
      foregroundImage: './assets/adaptive-icon.png',
      backgroundColor: '#080812'
    },
    package: 'com.yourcompany.socialpulse',
    versionCode: 1,
    permissions: ['INTERNET', 'CAMERA', 'READ_EXTERNAL_STORAGE', 'WRITE_EXTERNAL_STORAGE']
  },
  web: {
    favicon: './assets/favicon.png',
    bundler: 'metro',
    title: 'SocialPulse — Social Media Manager'
  },
  plugins: [
    'expo-font',
    'expo-blur',
    [
      'expo-build-properties',
      {
        android: { compileSdkVersion: 34, targetSdkVersion: 34 },
        ios: { deploymentTarget: '14.0' }
      }
    ]
  ],
  extra: {
    eas: { projectId: 'your-project-id' }
  }
});
