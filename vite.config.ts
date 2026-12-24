import { defineConfig } from 'vite'

// Dynamically import the plugin to avoid ESM `require` issues when esbuild runs
export default async () => {
  const react = (await import('@vitejs/plugin-react')).default
  return defineConfig({
    plugins: [react()],
    build: {
      outDir: 'build',
      // Keep the browser baseline of the previous release (Vite 7 default), so that
      // devices with older WebViews can still run the app after the update.
      target: ['chrome107', 'edge107', 'firefox104', 'safari16']
    }
  }) as any
}
