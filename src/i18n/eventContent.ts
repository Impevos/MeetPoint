import type { EventItem } from '../data/events'

type EventContentOverride = Partial<
  Pick<
    EventItem,
    'title' | 'description' | 'date' | 'time' | 'highlight' | 'venue' | 'location'
  >
> & {
  organizer?: Partial<EventItem['organizer']>
}

/** Demo etkinlik metinleri — TR seçilince kart/detay sayfalarında kullanılır */
export const eventContentTr: Record<string, EventContentOverride> = {
  'global-dev-summit': {
    title: 'Global Dev Zirvesi 2024',
    description:
      'Binlerce geliştiriciyle buluşun: bulut altyapısı, yapay zeka ve frontend çerçevelerinde teknik oturumlar, ağ kurma ve üç gün dolu program.',
    date: '3-5 Ağu',
    time: '09:00 - 18:00 PST',
    highlight: 'Yarın',
    venue: 'Moscone Merkezi',
    organizer: {
      tagline: '2016\'dan beri geliştiriciler için konferanslar',
      message:
        'İlk gün kapılar 08:00\'de açılır — keynote için erken gelin. Öğleden sonra atölye oturumları için laptop getirin.',
    },
  },
  'mastering-ceramics': {
    title: 'Seramikte Ustalık',
    description:
      'Çömlekçi tekerleği ve sır tekniklerinin temellerini öğrenmek isteyenler için uygulamalı atölye.',
    date: '6 Ağu',
    time: '13:00 - 17:00 PST',
    venue: 'Riverside Clay Stüdyosu',
    organizer: {
      tagline: 'SE Portland\'da topluluk seramik stüdyosu',
      message:
        'Kil, araçlar ve fırınlama dahil — kirlenmesini umursamadığınız kıyafetler giyin. Eserler iki hafta sonra teslim alınır.',
    },
  },
  'indie-night-live': {
    title: 'Indie Gece Canlı',
    description:
      'Dört yükselen indie grup, bir depo sahnesi ve sürpriz bir headliner\'ın gece seti.',
    date: '5 Ağu',
    time: '20:00 - 01:00 EST',
    venue: 'Wythe\'deki Depo',
    organizer: {
      tagline: 'Brooklyn ve Queens genelinde canlı gösteriler',
      message:
        '18+ zorunlu, kapıda kimlik kontrolü. Sürpriz headliner gece yarısı sahneye çıkar — erken ayrılmayın.',
    },
  },
  'ai-product-conf': {
    title: 'Yapay Zeka Ürün Konferansı',
    description:
      'Ekiplerin gerçekten kullanılan yapay zeka özelliklerini nasıl çıkardığı — vaka çalışmaları, değerlendirme stratejileri ve canlı ürün incelemeleri.',
    date: '8 Ağu',
    time: '10:00 - 19:00 CST',
    venue: 'Palmer Etkinlik Merkezi',
    organizer: {
      tagline: 'Yapay zeka ürün geliştirme odaklı etkinlikler',
      message:
        'Her konuşma canlı inceleme ile biter; kendi ürününüz hakkında sorular getirin. Slaytlar aynı akşam paylaşılır.',
    },
  },
  'urban-sketching': {
    title: 'Kentsel Eskiz Yürüyüşü',
    description:
      'Şehir siluetini çizmek için rehberli bir öğleden sonra. Malzemeler dahil, deneyim gerekmez.',
    date: '9 Ağu',
    time: '14:00 - 17:00 CST',
    venue: 'Millennium Park — Kuzey Kapı',
    organizer: {
      tagline: 'Herkese açık haftalık eskiz yürüyüşleri',
      message:
        'Kuzey kapıda buluşuyoruz; öğleden sonra yaklaşık iki kilometre yürüyoruz — rahat ayakkabı iyi olur. Defter ve kurşun kalem sağlanır.',
    },
  },
  'startup-pitch-day': {
    title: 'Startup Pitch Günü',
    description:
      'On iki erken aşama kurucu yatırımcı paneline sunum yapar; ardından açık ağ kurma.',
    date: '14 Ağu',
    time: '18:00 - 21:30 EST',
    venue: 'Flatiron Kurucular Salonu',
    organizer: {
      tagline: 'İlk kez kurucuları sermayeyle buluşturuyoruz',
      message:
        'Sunumlar 18:30\'da başlar. Geri bildirim isteyen kurucular açık ağ saatinde kalsın.',
    },
  },
  'design-systems-workshop': {
    title: 'Tasarım Sistemleri Atölyesi',
    description:
      'Bir günde token tabanlı tasarım sistemi oluşturun — temalandırma, bileşen API\'leri ve mühendisliğe devir.',
    date: '19 Ağu',
    time: '09:00 - 16:00 UTC',
    venue: 'Çevrimiçi — oturumdan önce link gönderilir',
    organizer: {
      tagline: 'Ürün ekipleri için tasarım sistemi eğitimi',
      message:
        'Katılım linki 24 saat önce gider. Canlı takip için Figma ve Node 20 kurulu olsun.',
    },
  },
  'sunrise-half-marathon': {
    title: 'Gün Doğumu Yarı Maratonu',
    description:
      'İlk ışıkta başlayan sahil 21K; her seviye için tempo grupları ve sahil bitişi.',
    date: '23 Ağu',
    time: '05:30 - 11:00 PST',
    venue: 'Mission Bay Park',
    organizer: {
      tagline: 'Pasifik kıyısı boyunca yol ve trail yarışları',
      message:
        'Numune teslimi bir gün önce Mission Bay Park\'ta. 1:30–2:45 tempo grupları start bandının arkasında.',
    },
  },
  'jazz-in-the-park': {
    title: 'Parkta Caz',
    description:
      'Şehrin kalbinde açık hava akşamı: bakır, blues ve yemek kamyonları.',
    date: '30 Ağu',
    time: '18:00 - 23:00 CST',
    venue: 'Louis Armstrong Park',
    organizer: {
      tagline: 'Ücretsiz mahalle müzik geceleri',
      message:
        'Battaniye getirin, aç gelin — doğu çimde 17:00\'den itibaren on iki yemek kamyonu. Yağmur veya güneş, etkinlik devam eder.',
    },
  },
  'modern-art-after-hours': {
    title: 'Modern Sanat Gece Saatleri',
    description:
      'Müze, yeni çağdaş kanat için küratör rehberli tur için geç saatlere kadar açık.',
    date: '3 Eyl',
    time: '19:00 - 22:00 PST',
    venue: 'LA Çağdaş Sanat Müzesi',
    organizer: {
      tagline: 'Müzede akşam söyleşileri ve turlar',
      message:
        'Turlar atriumdan her 30 dakikada kalkar; son tur 21:00\'de. Flaşsız fotoğraf serbest.',
    },
  },
  'growth-marketing-summit': {
    title: 'Büyüme Pazarlama Zirvesi',
    description:
      'Retention, fiyatlandırma ve yaşam döngüsü pazarlamasında uygulayıcılardan iki günlük taktikler.',
    date: '10-11 Eyl',
    time: '09:30 - 17:30 PST',
    venue: 'Bell Harbor Konferans Merkezi',
    organizer: {
      tagline: 'Operatör liderliğinde pazarlama zirveleri',
      message:
        'İkinci gün tamamen atölye formatında; oda başına en fazla 40 kişi — program açılınca oturumlarınızı erken seçin.',
    },
  },
  'rust-systems-bootcamp': {
    title: 'Rust Sistemler Bootcamp',
    description:
      'Ownership, lifetime ve async iç yapıları üzerine bir hafta sonu — laptop ve çalışan toolchain getirin.',
    date: '17-18 Eyl',
    time: '10:00 - 18:00 UTC',
    venue: 'Çevrimiçi — oturumdan önce link gönderilir',
    organizer: {
      tagline: 'Uygulamalı sistem programlama eğitimleri',
      message:
        'Cumartesi\'den önce en güncel Rust toolchain\'i kurun — ilk yirmi dakikada kod yazmaya başlıyoruz.',
    },
  },
}
