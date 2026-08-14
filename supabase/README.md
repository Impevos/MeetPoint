# Supabase kurulumu

Bu klasördeki dosyalar Supabase projesinde çalıştırılmak üzere hazırlandı.
Uygulama bağlantısı (`src/lib/supabase.ts`, `VITE_SUPABASE_URL` /
`VITE_SUPABASE_ANON_KEY`) zaten kurulu.

| Dosya | Ne yapar |
|---|---|
| `migrations/0001_support_requests.sql` | Help Center formunun yazdığı tablo |
| `migrations/0002_profiles_and_roles.sql` | Profiller, roller, ortak yardımcı fonksiyonlar |
| `migrations/0003_events.sql` | Organizatörler ve etkinlikler |
| `migrations/0004_workers.sql` | Kapı görevlisi hesapları, atamalar, müsaitlik |
| `migrations/0005_tickets_and_checkins.sql` | Bilet tipleri, biletler, kapıda okutma |
| `migrations/0006_event_image_storage.sql` | Etkinlik görselleri için Storage bucket'ı ve politikaları |
| `migrations/0007_event_ticket_prices.sql` | Etkinlik başına bilet tipi fiyatları (Free/Default/VIP/VIP+) |
| `migrations/0008_event_approval.sql` | Organizatör etkinlikleri admin onayından geçmeden yayınlanamaz |
| `migrations/0009_admin_visibility.sql` | Admin panelinin kullanıcı e-postalarını ve rollerini görebilmesi |
| `migrations/0010_worker_assignment_workflow.sql` | Etkinlik başına worker kontenjanı, admin ataması ve worker'ın kendi kendine katılması |
| `migrations/0011_notifications.sql` | Genel bildirimler — etkinlik onaya gönderilince adminlere, onaylanınca organizatöre |
| `migrations/0012_become_worker.sql` | Kullanıcının kendi kendine worker olması — **0013 tarafından kapatıldı** |
| `migrations/0013_worker_applications.sql` | Worker başvuru formu, admin onayı ve başvuruları açıp kapatan ayar |
| `migrations/0014_checkin_scoping.sql` | Doğru görevli sayımı + biletin etkinliğine bağlı giriş kontrolü |
| `migrations/0015_events_images_bucket.sql` | `events-images` bucket adı düzeltmesi + etkinlik başına klasör |
| `seed.sql` | `src/data/*.ts` içindeki demo içeriğin tablo karşılığı |
| `functions/send-support-email/` | Destek mesajını e-postaya ileten Edge Function |

Migration'lar birbirine bağımlı — **numara sırasıyla** çalıştırın.

---

## 1. Şemayı kur

Supabase panelinde `SQL Editor` bölümünü açın, her dosyanın içeriğini sırayla
yapıştırıp çalıştırın. Dosyalar `if not exists` / `on conflict do nothing` ile
yazıldığı için tekrar çalıştırmak zarar vermez.

Supabase CLI kuruluysa tek komut yeterli:

```bash
npx supabase link --project-ref <proje-ref>
npx supabase db push
```

Demo içeriği de isterseniz `seed.sql` dosyasını en son çalıştırın. Etkinlikler,
bilet tipleri, dört worker hesabı ve yedi demo bilet gelir.

---

## 2. Kendinize admin rolü verin

Rol bilgisi `user_roles` tablosunda ve o tabloya uygulamadan yazılamıyor —
kullanıcı kendi rolünü değiştirebilseydi herkes kendini admin yapabilirdi.
İlk admini panelden ekleyin:

```sql
insert into public.user_roles (user_id, role)
select id, 'admin' from auth.users where email = 'siz@ornek.com';
```

Bundan sonra admin ekranları (`AdminEvents`, `AdminWorkers`, …) o hesapla
çalışır.

---

## 3. Worker hesapları

`src/data/workers.ts` içindeki `accessCode` alanı tabloya taşınmadı. O alan düz
metin bir parola; worker'ın kendi satırını okuyabilmesi için gereken RLS izni,
parolayı da okunur hale getirirdi. Bunun yerine her worker **gerçek bir Supabase
auth kullanıcısı** olur ve `workers.user_id` ile bağlanır.

Bir worker'ı etkinleştirmek için panelde `Authentication > Users > Add user` ile
hesabı açın, sonra bağlayın:

```sql
update public.workers
set user_id = (select id from auth.users where email = 'marcus.webb@meetpoint.io')
where email = 'marcus.webb@meetpoint.io';

insert into public.user_roles (user_id, role)
select id, 'worker' from auth.users where email = 'marcus.webb@meetpoint.io';
```

Giriş artık `supabase.auth.signInWithPassword` ile yapılır; `sessionStorage`
tabanlı statik oturumlara (`src/lib/session.ts`) gerek kalmaz.

**Kolay yol — başvuru + onay.** Yukarıdaki `update` çoğu durumda gerekmiyor:
kayıtlı bir kullanıcı navbar'daki **Become a Worker** düğmesiyle başvuru formunu
dolduruyor, admin `Admin > Workers` sayfasından onaylayınca worker kaydı
otomatik açılıyor ve hesaba bağlanıyor.

Akışın ayrıntıları (`0013_worker_applications.sql`):

- Başvuru `worker_applications` tablosuna `Pending` olarak düşer ve bütün
  adminlere bildirim gider. Kullanıcının aynı anda yalnızca bir bekleyen
  başvurusu olabilir (kısmi unique index).
- Kullanıcıya `update` politikası hiç verilmedi — kendi başvurusunu
  onaylaması mümkün değil. Onay/ret yalnızca `review_worker_application()`
  RPC'sinden geçer ve o da çağıranın admin olmasını şart koşar.
- Onaylanınca `provision_worker()` çalışır. Admin daha önce `AdminWorkers` ile
  aynı e-postaya bir kayıt açtıysa yeni satır açılmaz, o kayıt sahiplenilir —
  yani admin'in belirlediği `status` ve etkinlik atamaları korunur.
- Sonuç ne olursa olsun başvurana bildirim gider. Reddedilen başvuru tabloda
  kalır; kullanıcı tekrar başvurabilir.
- Başvurular `app_settings.worker_applications_open` ayarıyla tamamen
  kapatılabilir — `Admin > Workers` sayfasındaki anahtar bunu değiştiriyor.
  Kapalıyken düğme navbar'da hiç görünmez ve insert politikası da reddeder,
  yani kapatma yalnızca arayüzde değil veritabanında da geçerli.

> `0012_become_worker.sql` tek tıkla worker olmayı sağlıyordu; 0013 o
> fonksiyonu `drop` ediyor. İki dosyayı da sırayla çalıştırmak sorun değil.

> Admin panelinden worker hesabı açmak service_role anahtarı gerektirir, yani
> tarayıcıdan yapılamaz. Bunun için `admin-create-worker` adında bir Edge
> Function gerekiyor — henüz yazılmadı, şimdilik hesaplar panelden açılıyor.

---

## Şema özeti

- **profiles** — `auth.users` ile bire bir; kayıt olunca tetikleyiciyle otomatik
  açılır. Kullanıcı yalnızca kendi profilini okur/günceller.
- **user_roles** — `admin` / `worker` / `organizer`. Yalnızca service_role yazar.
  Politikalarda `public.is_admin()` ve `public.has_role()` üzerinden okunur.
- **organizers** — herkese açık okunur (etkinlik detayındaki organizatör kartı).
  `approved` alanını yalnızca admin değiştirebilir.
- **events** — slug id (`global-dev-summit`), çünkü rotalar bu id'yi kullanıyor.
  Yayınlanmış etkinlikleri giriş yapmamış ziyaretçi de görür; taslakları
  yalnızca sahibi ve admin görür.
- **workers** + **worker_event_assignments** + **worker_unavailable_dates** —
  worker kendi kaydını ve aynı etkinlikteki ekip arkadaşlarını görür.
- **ticket_tiers** — herkese açık okunur, yalnızca admin yazar.
- **tickets** — kullanıcı kendi biletlerini görür ve satın alır; o etkinliğe
  atanmış worker biletleri okuyabilir.

Şemadaki iki otomatik davranış:

- **PNR** (`GDS-4F2K`) bilet eklenirken tetikleyiciyle üretilir; uygulamanın kod
  üretmesi gerekmez.
- **`events.attendees`** bilet eklenip silindikçe tetikleyiciyle güncellenir.
  Kontenjan doluysa insert hata verir, yani aşırı satış veritabanı seviyesinde
  engellenir.

### Kapıda okutma

Check-in için `tickets` üzerinde update politikası **yok**; okutma
`check_in_ticket(code)` fonksiyonundan geçer:

```js
const { data, error } = await supabase.rpc('check_in_ticket', {
  code: 'MEETPOINT:<bilet id>', // veya doğrudan PNR: 'GDS-4F2K'
})
```

Fonksiyon QR yükünü de PNR'yi de kabul eder, çağıranın o etkinliğe atanmış bir
worker (veya admin) olduğunu doğrular ve zaten okutulmuş biletlerde
`already_checked_in: true` döner — böylece arayüz "bu bilet daha önce girdi"
uyarısını gösterebilir.

---

## Help Center formu (destek e-postası)

`/help` formundaki mesajlar `support_requests` tablosuna yazılır ve oradan
destek e-postasına iletilir. Tablo 1. adımda `0001_support_requests.sql` ile
zaten oluştu; **bu noktada form çalışır** ve mesajlar tabloya düşer. E-posta
bildirimi aşağıdaki adımlarla devreye girer.

Tablo oluşmadan form gönderilirse kullanıcı "Support requests are not set up on
this environment yet" mesajını görür ve tarayıcı konsoluna
`support_requests insert failed` kaydı düşer.

**a) E-posta sağlayıcısında hesap aç**

Fonksiyon [Resend](https://resend.com) kullanacak şekilde yazıldı (ücretsiz
kotası bu iş için yeterli). Gönderim yapacağın alan adını Resend'de doğrula ve
bir API anahtarı oluştur.

**b) Fonksiyonu deploy et**

```
supabase functions deploy send-support-email
```

**c) Secret'ları tanımla**

```
supabase secrets set RESEND_API_KEY=<resend api anahtarı>
supabase secrets set SUPPORT_EMAIL=<mesajların düşeceği adres>
supabase secrets set SUPPORT_FROM_EMAIL=<Resend'de doğrulanmış gönderici adresi>
```

Destek mesajlarının hangi adrese gideceği koda gömülmedi; `SUPPORT_EMAIL`
secret'ıyla belirleniyor, yani adresi değiştirmek için kod değişikliği
gerekmiyor.

**d) Database Webhook bağla**

Supabase panelinde `Database > Webhooks > Create a new hook`:

| Alan | Değer |
|---|---|
| Table | `public.support_requests` |
| Events | `Insert` |
| Type | `Supabase Edge Functions` |
| Edge Function | `send-support-email` |

Kaydettikten sonra formdan bir test mesajı gönder ve `SUPPORT_EMAIL` adresine
ulaştığını doğrula. Gelmezse `Edge Functions > send-support-email > Logs`
ekranındaki hata kaydına bak.

Notlar:

- Form giriş yapmayı gerektirmez; RLS politikası `anon` rolüne de ekleme izni verir.
- Fonksiyon yalnızca `INSERT` olaylarını işler, diğerlerini sessizce yok sayar.
- Mesaj içeriği e-postaya konmadan önce HTML olarak kaçırılır (escape edilir), bu
  yüzden forma yazılan etiketler mail istemcisinde çalışmaz.
- Yanıt adresi (`reply_to`) mesajı gönderen kişinin adresine ayarlanır; destek
  ekibi doğrudan yanıtlayabilir.
