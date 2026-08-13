# MeetPoint i18n

Şu an TR/EN sadece organizer sayfalarında (`/organizer/*`) çalışıyor.

Ana sayfadan panele gitmek için sağ alttaki **Organizer** butonunu kullan (MEET-6).

Tüm uygulamada geçerli olması için:
1. `messages.ts` — metinleri tr/en ekle
2. `useLanguage()` — bileşende kullan
3. Sabit yazıları çeviri anahtarlarıyla değiştir
4. `App.tsx` — `<LanguageProvider>` ekle
