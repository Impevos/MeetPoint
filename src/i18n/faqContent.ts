import type { Lang } from './messages'

export const faqContent = {
  tr: {
    forOrganizers: 'Organizerlar için',
    readyTitle: 'Organizer olmaya hazır mısın?',
    readyDesc: 'Organizer profilini oluştur ve ilk etkinliğini yayınla.',
    sections: [
      {
        title: 'Başlarken',
        icon: 'rocket_launch',
        faqs: [
          {
            q: 'Nasıl organizer olurum?',
            a: 'MeetPoint hesabı oluştur, ardından organizer kaydını tamamla. Kuruluş adı, kısa tanıtım ve profil görseli istenir — bunlar yayınladığın her etkinlikte görünür.',
          },
          {
            q: 'Organizer kartımda ne görünür?',
            a: 'Katılımcılar avatarını, adını, tanıtımını ve o etkinlik için yazdığın mesajı görür. Varış saati, getirilecekler gibi sık sorulanları mesaja yaz.',
          },
        ],
      },
      {
        title: 'Etkinlik yönetimi',
        icon: 'event_available',
        faqs: [
          {
            q: 'Kontenjan nasıl çalışır?',
            a: 'Etkinlik oluştururken kapasite belirlersin. Sayfa canlı doluluk çubuğu gösterir, %10\'dan az yer kaldığında uyarır ve limit dolunca katılım kapanır.',
          },
          {
            q: 'Hangi bilet türlerini sunabilirim?',
            a: 'Dört kademe: Ücretsiz giriş, öğrenci yarı fiyat, VIP iki kat, VIP+ üç kat. Ücretsiz etkinlikte tüm kademeler ücretsiz kalır.',
          },
          {
            q: 'Katılan herkese mesaj yazabilir miyim?',
            a: 'Etkinlik sayfasındaki organizer mesajı herkese görünür. İstediğin zaman güncellersin.',
          },
          {
            q: 'Etkinliği iptal edersem ne olur?',
            a: 'Bilet sahiplerine bildirim gider; ücretli biletler tam iade edilir. Sayfa erişilebilir kalır.',
          },
        ],
      },
      {
        title: 'Ödemeler',
        icon: 'payments',
        faqs: [
          {
            q: 'Ne zaman ödeme alırım?',
            a: 'Etkinlik bittikten ve iade süresi kapandıktan sonra ödeme organizer profilindeki hesaba aktarılır.',
          },
          {
            q: 'MeetPoint ne kadar komisyon alır?',
            a: 'Ücretsiz etkinliklerde ücret yok. Ücretli etkinliklerde bilet başına hizmet bedeli kesilir ve ekstrenizde gösterilir.',
          },
        ],
      },
    ],
  },
  en: {
    forOrganizers: 'For organizers',
    readyTitle: 'Ready to host?',
    readyDesc: 'Set up your organizer profile and publish your first event.',
    sections: [
      {
        title: 'Getting started',
        icon: 'rocket_launch',
        faqs: [
          {
            q: 'How do I become an organizer?',
            a: 'Sign up for a MeetPoint account, then complete organizer onboarding. You will be asked for your organization name, a short tagline, and a profile image — these appear on every event you publish.',
          },
          {
            q: 'What shows up on my organizer card?',
            a: 'Attendees see your avatar, name, tagline, and the message you write for that specific event. The message is the best place to put arrival times, what to bring, and anything else people ask repeatedly.',
          },
        ],
      },
      {
        title: 'Running an event',
        icon: 'event_available',
        faqs: [
          {
            q: 'How does the spot limit work?',
            a: 'You set a capacity when you create the event. The event page shows a live progress bar, warns attendees when fewer than 10% of spots remain, and disables joining once the limit is reached.',
          },
          {
            q: 'Which ticket types can I offer?',
            a: 'Four tiers are available: Free entry, Student at half price, VIP at double, and VIP+ at triple. Prices are derived from the base price you set for the event, so a free event stays free across every tier.',
          },
          {
            q: 'Can I message everyone who joined?',
            a: 'The organizer message on your event page is shown to everyone viewing it, including people who have already joined. Update it any time — attendees see the current version.',
          },
          {
            q: 'What happens if I cancel an event?',
            a: 'Everyone holding a ticket is notified and any paid tickets are refunded in full. The event page stays reachable so attendees who bookmarked the link understand what happened.',
          },
        ],
      },
      {
        title: 'Payouts',
        icon: 'payments',
        faqs: [
          {
            q: 'When do I get paid?',
            a: 'Payouts are released after the event ends, once the refund window has closed. They land in the bank account attached to your organizer profile.',
          },
          {
            q: 'What does MeetPoint charge?',
            a: 'Free events cost nothing to host. Paid events carry a per-ticket service fee, which is deducted before payout and itemised on your statement.',
          },
        ],
      },
    ],
  },
} as const

export type FaqContent = (typeof faqContent)[Lang]
