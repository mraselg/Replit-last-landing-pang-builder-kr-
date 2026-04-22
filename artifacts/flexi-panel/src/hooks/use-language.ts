import { create } from 'zustand';
import { persist } from 'zustand/middleware';

type Language = 'en' | 'bn';

interface LanguageState {
  language: Language;
  setLanguage: (lang: Language) => void;
  toggleLanguage: () => void;
}

export const useLanguage = create<LanguageState>()(
  persist(
    (set) => ({
      language: 'en',
      setLanguage: (language) => set({ language }),
      toggleLanguage: () => set((state) => ({ language: state.language === 'en' ? 'bn' : 'en' })),
    }),
    {
      name: 'flexi-language-storage',
    }
  )
);
