# MeetPoint i18n

Organizer paneline **giriş yaptıktan sonra** navbar sağ üstteki hesap menüsündeki **Profile** linkinden gidilir. `/organizer/*` rotaları `RequireAuth` ile korunur — oturum yoksa `/login`e yönlendirilir.

## Merge sonrası — tam kapsam

| Özellik | Merge ile gelir mi? |
|--------|---------------------|
| **Tema (açık/koyu)** | Evet — tüm uygulama |
| **Dil (TR/EN)** | Evet — tüm uygulama |

Organizer → Ayarlar'dan dil seçilince tercih `localStorage` (`meetpoint-lang`) ile saklanır — tema gibi **tüm uygulamaya** yansır.

## Kapsanan alanlar

- Ana sayfa, etkinlikler, detay, bilet, ödeme
- Giriş, kayıt, şifre sıfırlama, organizer kayıt
- Profil, yardım, organizer SSS
- Navbar, footer, keşfet modalı, etkinlik asistanı
- Admin paneli, worker konsolu
- Organizer workspace (`messages.ts`)

## Dosya yapısı

| Dosya | İçerik |
|-------|--------|
| `appMessages.ts` | Genel uygulama metinleri |
| `messages.ts` | Organizer panel metinleri |
| `adminMessages.ts` | Admin panel |
| `workerMessages.ts` | Worker konsolu |
| `assistantMessages.ts` | Etkinlik asistanı |
| `faqContent.ts` | Organizer SSS içeriği |
| `eventContent.ts` | Demo etkinlik TR çevirileri |
| `LanguageContext.tsx` | `useLanguage()` — `app`, `organizer`, `admin`, `worker`, `assistant`, `faq` |

## Kullanım

```tsx
const { lang, setLang, app: t } = useLanguage()
return <h1>{t.landing.title}</h1>
```

Yeni metin eklerken hem `tr` hem `en` anahtarını `appMessages.ts` (veya ilgili dosyaya) ekleyin.
