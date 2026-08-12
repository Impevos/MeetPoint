# MeetPoint i18n

Şu an TR/EN sadece organizer sayfalarında (`/organizer/*`) çalışıyor.

Tüm uygulamada geçerli olması için:
1. `messages.ts` — metinleri tr/en ekle
2. `useLanguage()` — bileşende kullan
3. Sabit yazıları çeviri anahtarlarıyla değiştir
4. `App.tsx` — `<LanguageProvider>` ekle
