import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.example.app',
  appName: 'Inframappa',
  webDir: 'dist/mobile-app/browser',
  server: {
    androidScheme: 'https'
  }
};

export default config;
