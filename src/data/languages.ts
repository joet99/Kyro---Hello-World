import { Language } from '../types';

export const LANGUAGES: Language[] = [
  {
    code: 'en',
    name: 'English',
    nativeName: 'English',
    translation: 'Hello, World.',
    subtitle: 'A timeless greeting, beautifully rendered.',
    speechLocale: 'en-US'
  },
  {
    code: 'zh',
    name: 'Mandarin Chinese',
    nativeName: '普通话',
    translation: '你好，世界。',
    subtitle: 'The rhythm of tones, welcoming the globe.',
    speechLocale: 'zh-CN'
  },
  {
    code: 'hi',
    name: 'Hindi',
    nativeName: 'हिन्दी',
    translation: 'नमस्ते दुनिया।',
    subtitle: 'An offering of respect to our shared existence.',
    speechLocale: 'hi-IN'
  },
  {
    code: 'es',
    name: 'Spanish',
    nativeName: 'Español',
    translation: 'Hola, Mundo.',
    subtitle: 'Warm, vibrant tones connecting continents.',
    speechLocale: 'es-ES'
  },
  {
    code: 'fr',
    name: 'French',
    nativeName: 'Français',
    translation: 'Bonjour, le monde.',
    subtitle: 'The language of diplomacy and elegant expression.',
    speechLocale: 'fr-FR'
  },
  {
    code: 'ar',
    name: 'Arabic',
    nativeName: 'العربية',
    translation: 'أهلاً بالعالم.',
    subtitle: 'An ancient call to unity and hospitability.',
    speechLocale: 'ar-SA',
    rtl: true
  },
  {
    code: 'bn',
    name: 'Bengali',
    nativeName: 'বাংলা',
    translation: 'হ্যালো বিশ্ব।',
    subtitle: 'Poetic, rhythmic resonance from the heart of Bengal.',
    speechLocale: 'bn-IN'
  },
  {
    code: 'pt',
    name: 'Portuguese',
    nativeName: 'Português',
    translation: 'Olá, Mundo.',
    subtitle: 'Breezy coastal greetings wrapping around the globe.',
    speechLocale: 'pt-BR'
  },
  {
    code: 'ru',
    name: 'Russian',
    nativeName: 'Русский',
    translation: 'Привет, мир.',
    subtitle: 'A soulful address across vast and diverse lands.',
    speechLocale: 'ru-RU'
  },
  {
    code: 'ur',
    name: 'Urdu',
    nativeName: 'اردو',
    translation: 'ہیلو دنیا۔',
    subtitle: 'Exquisite poetry and warmth spoken with grace.',
    speechLocale: 'ur-PK',
    rtl: true
  }
];
