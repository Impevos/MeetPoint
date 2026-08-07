# Supabase kurulumu — Help Center formu

Help Center formundaki (`/help`) mesajlar `support_requests` tablosuna yazılır ve
oradan destek e-postasına iletilir. Bu klasördeki dosyalar Supabase projesinde
çalıştırılmak üzere hazırlandı; uygulama kodu tarafında yapılacak bir şey kalmadı.

Projeye Supabase bağlantısı auth için zaten kurulu (`src/lib/supabase.ts` ve
`VITE_SUPABASE_URL` / `VITE_SUPABASE_ANON_KEY` değişkenleri), o yüzden aşağıdaki
adımlar yalnızca destek formunu ilgilendiriyor.

Kurulum iki aşamalı. **1. adımdan sonra form çalışmaya başlar** ve mesajlar
tabloya düşer; e-posta bildirimi 2. adımla devreye girer.

---

## 1. Tabloyu oluştur

Supabase panelinde `SQL Editor` bölümünü aç, `migrations/0001_support_requests.sql`
dosyasının içeriğini yapıştır ve çalıştır.

Bu SQL şunları yapar:

- `public.support_requests` tablosunu oluşturur
- Row Level Security'yi açar
- Ziyaretçilere **yalnızca kayıt ekleme** izni verir — kimse başkasının mesajını okuyamaz
- Kayıtları tarihe göre sıralamak için indeks ekler

Bu adım tamamlanmadan formdan gönderim yapılırsa kullanıcı "Support requests are
not set up on this environment yet" mesajını görür ve tarayıcı konsoluna
`support_requests insert failed` kaydı düşer.

Adım tamamlandıktan sonra `npm run dev` ile formu test edebilirsin; gönderilen
mesajlar panelde `Table Editor > support_requests` altında görünür.

---

## 2. E-posta bildirimini aç

**a) E-posta sağlayıcısında hesap aç**

Fonksiyon [Resend](https://resend.com) kullanacak şekilde yazıldı (ücretsiz kotası
bu iş için yeterli). Gönderim yapacağın alan adını Resend'de doğrula ve bir API
anahtarı oluştur.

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
secret'ıyla belirleniyor, yani adresi değiştirmek için kod değişikliği gerekmiyor.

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

---

## Notlar

- Form giriş yapmayı gerektirmez; RLS politikası `anon` rolüne de ekleme izni verir.
- Fonksiyon yalnızca `INSERT` olaylarını işler, diğerlerini sessizce yok sayar.
- Mesaj içeriği e-postaya konmadan önce HTML olarak kaçırılır (escape edilir), bu
  yüzden forma yazılan etiketler mail istemcisinde çalışmaz.
- Yanıt adresi (`reply_to`) mesajı gönderen kişinin adresine ayarlanır; destek
  ekibi doğrudan yanıtlayabilir.
