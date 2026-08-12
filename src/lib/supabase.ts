import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY

/** .env.local doldurulmadıysa false — Supabase'e bağlı özellikler bunu kontrol edebilir */
export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseKey)

if (!isSupabaseConfigured) {
  console.error(
    'Supabase ortam değişkenleri eksik. Proje kökünde .env.local dosyası oluşturup ' +
      'VITE_SUPABASE_URL ve VITE_SUPABASE_ANON_KEY değerlerini girin (.env.example dosyasına bakın). ' +
      'Bu değerler olmadan giriş, kayıt ve destek formu çalışmaz.',
  )
}

// Değişkenler eksikken createClient gerçek bir URL beklediği için hata fırlatıyor ve
// bu hata tüm uygulama ağacını düşürüyordu. Yer tutucu değerle istemciyi oluşturuyoruz:
// uygulama açılmaya devam eder, Supabase'e bağlı çağrılar ise hata döndürür.
export const supabase = createClient(
  supabaseUrl || 'http://localhost:54321',
  supabaseKey || 'missing-anon-key',
)
