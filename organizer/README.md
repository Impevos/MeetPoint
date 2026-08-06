# MeetPoint — Organizer (MEET-6)

Profil, dashboard ve ayarlar uygulaması. Kökteki Vite uygulamasından (landing / browse events) **ayrı** çalışır; çakışmaz.

```bash
cd organizer
npm install
cp .env.example .env.local
npm run dev
```

Tarayıcı: http://localhost:3000

---

# MeetPoint

Etkinlik ve bilet yönetim SaaS (Grup 2).

## Profil / dashboard teslim kapsamı

- Ortak tasarım sistemi (UI, tema, shell)
- Dashboard (metrikler, grafik geçmişi, aktivite)
- Profil ekranı (kişisel + organizasyon)
- Ayarlar (dil, görünüm, bildirim, güvenlik, bölge, gizlilik)

## Stack

- Next.js App Router + TypeScript
- Tailwind CSS
- Supabase Auth / PostgreSQL / Storage / RLS
- Zod + React Hook Form + Sonner + Recharts

## Kurulum

```bash
npm install
cp .env.example .env.local
npm run dev
```

Supabase SQL Editor’da: `supabase/profiles.sql`, ardından `supabase/events.sql`.

## Senin demoda göster

| Rota | Ne gösterir |
|------|-------------|
| `/dashboard` | Metrik kartları + geçmiş aralık + aktiviteler |
| `/dashboard/profile` | Profil görüntüle / güncelle / avatar |
| `/dashboard/settings` | Dil, tema, şifre, bölgesel, export |

Takım modülleri (etkinlik / bilet / QR / kayıt) diğer üyelere aittir.
