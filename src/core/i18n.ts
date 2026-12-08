import type { LanguageMode, LocalizedText } from './types'

/**
 * Exam-Safe Hybrid text resolver:
 * Returns Hinglish when selected & available, otherwise falls back to English.
 */
export function tText(text: LocalizedText | undefined, lang: LanguageMode): string {
  if (!text) return ''
  if (lang === 'hinglish' && text.hinglish && text.hinglish.trim().length > 0) {
    return text.hinglish
  }
  return text.en
}

export const UI_COPY = {
  appName: 'ClaudeCertPrep',
  examSafeBanner: {
    en: 'English mode active — all study notes, explanations, and exam questions are in standard English.',
    hinglish:
      'Hinglish mode active (Exam-Safe Hybrid) — exam questions official English mein rahenge taaki Pearson VUE test ki practice exact rahe, jabki study notes, hints aur explanations easy Hinglish mein dikhenge.',
  },
  nav: {
    dashboard: { en: 'Dashboard', hinglish: 'Dashboard' },
    study: { en: 'Study Guides', hinglish: 'Study Guides' },
    practice: { en: 'Practice Quiz', hinglish: 'Practice Quiz' },
    mock: { en: 'Mock Exam', hinglish: 'Mock Exam' },
    flashcards: { en: 'Flashcards', hinglish: 'Flashcards' },
    settings: { en: 'Settings', hinglish: 'Settings' },
  },
} as const
