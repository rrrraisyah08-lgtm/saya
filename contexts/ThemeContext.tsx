/**
 * ============================================
 * WATERMARK DEVELOPER
 * ============================================
 * Nama        : Edi Suherlan
 * GitHub      : github/edisuherlan
 * Email       : audhighasu@gmail.com
 * Website     : audhighasu.com
 * ============================================
 * 
 * FILE: contexts/ThemeContext.tsx
 * DESKRIPSI: Context untuk mengelola tema warna aplikasi
 * 
 * Context ini menyediakan:
 * - State untuk tema warna yang dipilih (pink, biru, hijau)
 * - Fungsi untuk mengubah tema warna
 * - Penyimpanan tema ke AsyncStorage untuk persistensi
 */

import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { ThemeColor } from '@/constants/theme';

// Key untuk menyimpan tema di AsyncStorage
const THEME_STORAGE_KEY = '@gameaku:theme_color';

// Interface untuk context value
interface ThemeContextType {
  themeColor: ThemeColor;
  setThemeColor: (color: ThemeColor) => Promise<void>;
}

// Buat context dengan default value
const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

// Interface untuk provider props
interface ThemeProviderProps {
  children: ReactNode;
}

/**
 * Provider untuk ThemeContext
 * 
 * Provider ini:
 * 1. Menginisialisasi tema dari AsyncStorage saat mount
 * 2. Menyediakan state dan fungsi untuk mengubah tema
 * 3. Menyimpan tema ke AsyncStorage setiap kali berubah
 */
export function ThemeProvider({ children }: ThemeProviderProps) {
  // State untuk tema warna yang dipilih (default: biru)
  const [themeColor, setThemeColorState] = useState<ThemeColor>('blue');
  // State untuk loading saat memuat tema dari storage
  const [isLoading, setIsLoading] = useState(true);

  // Effect untuk memuat tema dari AsyncStorage saat mount
  useEffect(() => {
    loadTheme();
  }, []);

  /**
   * Fungsi untuk memuat tema dari AsyncStorage
   */
  const loadTheme = async () => {
    try {
      const savedTheme = await AsyncStorage.getItem(THEME_STORAGE_KEY);
      if (savedTheme && (savedTheme === 'pink' || savedTheme === 'blue' || savedTheme === 'green')) {
        setThemeColorState(savedTheme as ThemeColor);
      }
    } catch (error) {
      console.error('Error loading theme:', error);
    } finally {
      setIsLoading(false);
    }
  };

  /**
   * Fungsi untuk mengubah tema warna
   * 
   * @param color - Tema warna baru yang dipilih
   */
  const setThemeColor = async (color: ThemeColor) => {
    try {
      // Update state
      setThemeColorState(color);
      // Simpan ke AsyncStorage
      await AsyncStorage.setItem(THEME_STORAGE_KEY, color);
    } catch (error) {
      console.error('Error saving theme:', error);
      alert('Gagal menyimpan tema');
    }
  };

  // Jangan render children sampai tema selesai dimuat
  if (isLoading) {
    return null;
  }

  return (
    <ThemeContext.Provider value={{ themeColor, setThemeColor }}>
      {children}
    </ThemeContext.Provider>
  );
}

/**
 * Hook untuk menggunakan ThemeContext
 * 
 * @returns ThemeContextType - Object berisi themeColor dan setThemeColor
 * @throws Error jika digunakan di luar ThemeProvider
 */
export function useThemeColorContext(): ThemeContextType {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useThemeColorContext must be used within a ThemeProvider');
  }
  return context;
}

