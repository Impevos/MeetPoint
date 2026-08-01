# MeetPoint SaaS Event Platform — Ekran Envanteri

> Kaynak: Google Stitch projesi `MeetPoint SaaS Event Platform` (`projects/9973996397703063280`).
> Tasarım sistemi referansı için bkz. [PROJECT-DESIGN.md](PROJECT-DESIGN.md).

Bu proje altında toplam **7 ekran** bulunmaktadır. Tümü `DESKTOP` cihaz tipinde, `2560px` genişliğinde tasarlanmıştır.

## Ekran Listesi

| # | Ekran Adı | Amaç | Boyut (WxH) | Stitch Screen ID |
|---|-----------|------|-------------|------------------|
| 1 | MeetPoint \| Discover Amazing Events | Ana sayfa / keşif — öne çıkan ve yaklaşan etkinliklerin sergilendiği giriş ekranı | 2560x3010 | `2ce96b7d72c244899c99cb2faf5baf67` |
| 2 | Browse Events \| MeetPoint | Etkinlik arama ve filtreleme — kategori, tarih, konum bazlı listeleme | 2560x2048 | `5a3709ec99e043beaadcfb908a7f8278` |
| 3 | Event Details \| MeetPoint | Tekil etkinlik detay sayfası — açıklama, konum, bilet seçenekleri, satın alma aksiyonu | 2560x3476 | `c0c26b8887c44e719c9b8085ffa7a7bf` |
| 4 | My Ticket \| FutureScape Summit 2024 | Satın alınan biletin görüntülenmesi — QR kod, etkinlik özeti, katılımcı bilgisi | 2560x2066 | `f5db65709ef14f95ba016d79e3c54dea` |
| 5 | Create New Event \| MeetPoint | Organizatörlerin yeni etkinlik oluşturma formu — başlık, tarih, konum, bilet tipi tanımlama | 2560x2048 | `15eb8838027d45f0a3702b65c24b94df` |
| 6 | Organizer Workspace \| MeetPoint | Organizatör paneli — etkinlik yönetimi, satış istatistikleri, katılımcı takibi | 2560x2094 | `1d96c4895b97452b9dbe7351580e403a` |
| 7 | Admin Console \| MeetPoint Management | Platform yönetici konsolu — kullanıcı/etkinlik moderasyonu, sistem geneli raporlar | 2560x2048 | `a7543d2318124e3f808f1dfcede47e61` |

## Kullanıcı Akışı (Varsayılan Sıralama)

```
Discover (1) → Browse Events (2) → Event Details (3) → My Ticket (4)
                                              ↑
                     Organizer Workspace (6) ← Create New Event (5)
                                              ↑
                                    Admin Console (7)
```

- **Katılımcı (Attendee) akışı:** 1 → 2 → 3 → 4
- **Organizatör (Organizer) akışı:** 6 → 5 → 3
- **Yönetici (Admin) akışı:** 7 (bağımsız, moderasyon amaçlı)

## Notlar

- Ekran görselleri ve HTML kaynak kodları Stitch üzerinden `get_screen` çağrısıyla `projects/9973996397703063280/screens/{screenId}` formatında çekilebilir.
- Proje altında ayrıca neredeyse aynı isimli ikinci bir proje (`MeetPoint Event SaaS Platform`, `projects/3819892923222574451`) mevcuttur; içerik karşılaştırması yapılmadı, gerekirse ayrıca incelenmelidir.
