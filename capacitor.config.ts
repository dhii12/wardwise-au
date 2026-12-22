import type { CapacitorConfig } from '@capacitor/cli'

const config: CapacitorConfig = {
  appId: 'au.wardwise.study',
  appName: 'WardWise AU',
  webDir: 'dist',
  ios: {
    contentInset: 'never',
    backgroundColor: '#fbf8f3',
    preferredContentMode: 'mobile',
    limitsNavigationsToAppBoundDomains: true,
  },
  android: {
    backgroundColor: '#fbf8f3',
  },
  plugins: {
    SplashScreen: {
      launchShowDuration: 600,
      launchAutoHide: true,
      backgroundColor: '#fbf8f3',
      showSpinner: false,
    },
    StatusBar: {
      style: 'LIGHT',
      backgroundColor: '#ffffff',
    },
    LocalNotifications: {
      iconColor: '#0f766e',
    },
  },
}

export default config
