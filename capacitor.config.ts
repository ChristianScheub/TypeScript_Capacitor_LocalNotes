import { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'de.scheub.localNotes',
  appName: 'Local-Notes',
  webDir: 'build',
  server: {
    androidScheme: 'https'
  },
  ios: {
    contentInset: 'never',
    scrollEnabled: true,
    overrideUserAgent: undefined,
    preferredContentMode: 'mobile'
  },
  plugins: {
    // The UI is always dark, so the system bars need light icons regardless of the device theme.
    SystemBars: {
      style: 'DARK'
    },
    Filesystem: {
      androidPermissions: [
        'READ_EXTERNAL_STORAGE',
        'WRITE_EXTERNAL_STORAGE'
      ]
    }
  }
  
};

export default config;
