/**
 * Below are the colors that are used in the app. The colors are defined in the light and dark mode.
 * There are many other ways to style your app. For example, [Nativewind](https://www.nativewind.dev/), [Tamagui](https://tamagui.dev/), [unistyles](https://reactnativeunistyles.vercel.app), etc.
 */

import { Platform } from 'react-native';

// Tema warna yang tersedia: pink, biru, hijau
export type ThemeColor = 'pink' | 'blue' | 'green';

// Konfigurasi warna untuk setiap tema
const themeColors: Record<ThemeColor, { light: string; dark: string }> = {
  pink: {
    light: '#ff6b9d',  // Pink terang
    dark: '#ff8fb3',   // Pink lebih terang untuk dark mode
  },
  blue: {
    light: '#0a7ea4',  // Biru standar
    dark: '#4ecdc4',   // Cyan untuk dark mode
  },
  green: {
    light: '#10b981',  // Hijau terang
    dark: '#34d399',   // Hijau lebih terang untuk dark mode
  },
};

// Fungsi untuk mendapatkan warna tint berdasarkan tema warna yang dipilih
export const getTintColor = (themeColor: ThemeColor, isDark: boolean): string => {
  return themeColors[themeColor][isDark ? 'dark' : 'light'];
};

const tintColorLight = '#0a7ea4';
const tintColorDark = '#fff';

export const Colors = {
  light: {
    text: '#11181C',
    background: '#fff',
    tint: tintColorLight,
    icon: '#687076',
    tabIconDefault: '#687076',
    tabIconSelected: tintColorLight,
  },
  dark: {
    text: '#ECEDEE',
    background: '#151718',
    tint: tintColorDark,
    icon: '#9BA1A6',
    tabIconDefault: '#9BA1A6',
    tabIconSelected: tintColorDark,
  },
};

// Fungsi untuk mendapatkan Colors dengan tema warna yang dipilih
export const getColorsWithTheme = (themeColor: ThemeColor, isDark: boolean) => {
  const tint = getTintColor(themeColor, isDark);
  return {
    light: {
      ...Colors.light,
      tint,
      tabIconSelected: tint,
    },
    dark: {
      ...Colors.dark,
      tint,
      tabIconSelected: tint,
    },
  };
};

export const Fonts = Platform.select({
  ios: {
    /** iOS `UIFontDescriptorSystemDesignDefault` */
    sans: 'system-ui',
    /** iOS `UIFontDescriptorSystemDesignSerif` */
    serif: 'ui-serif',
    /** iOS `UIFontDescriptorSystemDesignRounded` */
    rounded: 'ui-rounded',
    /** iOS `UIFontDescriptorSystemDesignMonospaced` */
    mono: 'ui-monospace',
  },
  default: {
    sans: 'normal',
    serif: 'serif',
    rounded: 'normal',
    mono: 'monospace',
  },
  web: {
    sans: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
    serif: "Georgia, 'Times New Roman', serif",
    rounded: "'SF Pro Rounded', 'Hiragino Maru Gothic ProN', Meiryo, 'MS PGothic', sans-serif",
    mono: "SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace",
  },
});
