import type { Config } from 'tailwindcss';
import aheadPreset from '@ahead-ui/core/tailwind-preset';

const config: Config = {
  presets: [aheadPreset],
  content: [
    './src/**/*.{js,ts,jsx,tsx,mdx}',
    './node_modules/@ahead-ui/components/**/*.js',
  ],
  darkMode: 'class',
};

export default config;
