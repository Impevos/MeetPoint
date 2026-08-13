# MeetPoint i18n



Şu an TR/EN sadece organizer sayfalarında (`/organizer/*`) çalışıyor.



Organizer paneline navbar'daki **Profile** linkinden veya giriş yapmış organizer hesabında profil menüsündeki **Profile** ile gidilir.



Tüm uygulamada geçerli olması için:

1. `messages.ts` — metinleri tr/en ekle

2. `useLanguage()` — bileşende kullan

3. Sabit yazıları çeviri anahtarlarıyla değiştir

4. `App.tsx` — `<LanguageProvider>` ekle

