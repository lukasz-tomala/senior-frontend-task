import { createI18n } from 'vue-i18n'
import en from './locales/en.json'
import pl from './locales/pl.json'

function pluralPl(choice: number): number {
  if (choice === 1) return 0
  const mod10  = choice % 10
  const mod100 = choice % 100
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 10 || mod100 >= 20)) return 1
  return 2
}

export const i18n = createI18n({
  legacy: false,
  locale: 'pl',
  fallbackLocale: 'en',
  messages: { en, pl },
  pluralRules: { pl: pluralPl },
})
