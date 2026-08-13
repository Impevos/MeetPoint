import type { Lang } from './messages'

export const pageContent = {
  tr: {
    aboutUs: {
      eyebrow: 'MeetPoint Hakkında',
      titleLine1: 'Daha fazlasını keşfet.',
      titleHighlight: 'Daha fazlasını yaşa.',
      intro:
        'MeetPoint, insanları ve deneyimleri tek bir yerde buluşturan bir etkinlik keşif platformudur. İlgi alanlarına uygun etkinlikleri bulmayı ve yeni şeyler keşfetmeyi kolaylaştırır.',
      whatWeDoTitle: 'Ne yapıyoruz?',
      whatWeDoBody:
        'MeetPoint etkinlik keşfetmenize, farklı kategorileri incelemenize, deneyimlere katılmanıza ve ilgi alanlarınızı paylaşan insanlarla tanışmanıza yardımcı olur.',
      whyTitle: 'Neden MeetPoint?',
      whyBody:
        'Doğru etkinliği bulmak karmaşık olmamalı. MeetPoint etkinlikleri ve insanları bir araya getirerek yeni deneyimler keşfetmeyi daha basit, kolay ve keyifli hale getirir.',
      visionTitle: 'Vizyonumuz',
      visionBody:
        'Her etkinliğin yeni bir deneyim, bağ veya fikrin başlangıcı olabileceğine inanıyoruz. Vizyonumuz insanları, toplulukları ve anlamlı etkinlikleri tek bir yerde buluşturmak.',
    },
    pricing: {
      eyebrow: 'Fiyatlandırma',
      titleLine1: 'Ücretsiz başla.',
      titleHighlight: 'Satış yaptıkça öde.',
      intro:
        'Etkinlik yayınlamak ücretsizdir. Yalnızca bilet satışı yaptığınızda ödeme alınır; ücretsiz buluşmalar ücretsiz kalır.',
      mostPopular: 'En popüler',
      plans: [
        {
          name: 'Community',
          price: 'Ücretsiz',
          cadence: 'ücretsiz etkinlikler için',
          summary: 'Ücretsiz bir etkinlik yayınlamak ve insanları kapıdan içeri almak için ihtiyacınız olan her şey.',
          features: [
            'Sınırsız ücretsiz etkinlik',
            'Etkinlik başına 200 katılımcıya kadar',
            'Kategori ve aramalı etkinlik sayfası',
            'Tek personel hesabıyla QR check-in',
          ],
          cta: 'Organize etmeye başla',
        },
        {
          name: 'Organizer',
          price: '%5',
          cadence: 'ücretli bilet başına',
          summary: 'Bilet satan ve daha fazla kapasite ile kapıda daha fazla personele ihtiyaç duyan ekipler için.',
          features: [
            'Community planındaki her şey',
            'Kademeli ücretli biletler (Öğrenci, VIP, VIP+)',
            'Etkinlik başına 5.000 katılımcıya kadar',
            'Sınırsız personel hesabı ve vardiya takvimi',
            'Katılımcı listesi ve check-in raporları',
          ],
          cta: 'Organize etmeye başla',
        },
        {
          name: 'Partner',
          price: 'Özel',
          cadence: 'bizimle konuşun',
          summary: 'Birden fazla şehirde tekrarlayan etkinlikler düzenleyen mekânlar ve festivaller için.',
          features: [
            'Organizer planındaki her şey',
            'Katılımcı limiti yok',
            'Tek mekân altında birden fazla organizer hesabı',
            'Öncelikli destek',
          ],
          cta: 'Bize ulaşın',
        },
      ],
      faq: [
        {
          q: 'Ücretli bilet ne demek?',
          a: 'Fiyatı sıfırın üzerinde olan her bilet. Ücretli bir etkinlikteki ücretsiz kademeler — VIP yanında ücretsiz giriş gibi — ücretlendirilmez.',
        },
        {
          q: 'Plan değiştirebilir miyim?',
          a: 'Evet. Planlar etkinlik bazlıdır; aynı ay içinde Community ile ücretsiz bir buluşma, Organizer ile biletli bir konferans düzenleyebilirsiniz.',
        },
      ],
      disclaimer:
        'MeetPoint bir öğrenci projesidir. Yukarıdaki planlar örnektir — uygulamada hiçbir yerde ödeme işlenmez.',
      organizerFaqLink: 'Organizer SSS',
    },
    contact: {
      eyebrow: 'İletişim',
      titleLine1: 'Bizimle konuş.',
      titleHighlight: 'Her mesajı okuyoruz.',
      intro: 'Sorunuza uygun yolu seçin — genel bir gelen kutusundan daha hızlı doğru yere ulaşır.',
      channels: [
        {
          title: 'Destek',
          description:
            'Bilet, ödeme veya hesabınızla ilgili sorunlar. İş günü içinde e-posta ile yanıt veriyoruz.',
          action: 'Destek formunu aç',
        },
        {
          title: 'Etkinlik düzenleme',
          description: 'Etkinlik listeleme, bilet kademeleri veya personel check-in hesapları hakkında sorular.',
          action: 'Organizer SSS oku',
        },
        {
          title: 'Mekânlar ve ortaklıklar',
          description:
            'Birden fazla şehirde tekrarlayan etkinlikler veya birden fazla organizer hesabına ihtiyaç duyan mekânlar.',
          action: 'Partner planına bak',
        },
      ],
      replyTitle: 'Ne zaman yanıt beklemelisiniz?',
      replyP1:
        'Destek mesajları bir iş günü içinde yanıtlanır. Etkinliğiniz önümüzdeki 24 saat içinde başlıyorsa mesajda belirtin — bunlar kuyruğun önüne alınır.',
      replyP2Before: 'Yazmadan önce',
      statusLink: 'durum sayfasına',
      replyP2After: ' bakmaya değer — platform genelinde bir sorun varsa önce orada görünür.',
    },
    status: {
      badge: 'MeetPoint Durumu',
      title: 'Her şey hazır.',
      intro: 'MeetPoint ana özelliklerinin ve hizmetlerinin güncel kullanılabilirliğini kontrol edin.',
      overallTitle: 'Tüm sistemler çalışıyor',
      overallBody: 'MeetPoint ana özellikleri şu anda kullanılabilir.',
      operational: 'Çalışıyor',
      servicesTitle: 'MeetPoint Hizmetleri',
      servicesSubtitle: 'Ana platform özelliklerinin güncel durumu',
      services: [
        {
          name: 'MeetPoint Platformu',
          description: 'Temel platform deneyimi',
        },
        {
          name: 'Etkinlik Keşfi',
          description: 'Mevcut etkinlikleri arayın ve keşfedin',
        },
        {
          name: 'Hesap ve Kimlik Doğrulama',
          description: 'Güvenli hesap erişimi ve oturum açma',
        },
        {
          name: 'Biletler ve Ödemeler',
          description: 'Bilet rezervasyonu ve ödeme hizmetleri',
        },
      ],
      footnote: 'MeetPoint, etkinlik deneyiminizi basit ve sorunsuz tutmak için tasarlandı.',
    },
    terms: {
      eyebrow: 'Yasal',
      title: 'Kullanım Şartları',
      introBefore: 'Bu şartlar MeetPoint\'in hem katılımcılar hem de organizatörler tarafından nasıl kullanılabileceğini kapsar. Son güncelleme:',
      lastUpdated: 'Ağustos 2026',
      s1h: '1. MeetPoint kullanımı',
      s1p1:
        'MeetPoint etkinlik keşfetmek, listelemek ve katılmak için bir platformdur. Etkinliklere göz atmak hesap gerektirmez; bilet almak veya etkinlik düzenlemek gerektirir.',
      s1p2:
        'Hesabınız altında olanlardan siz sorumlusunuz; şifrenizi kimseyle paylaşmayın. Başka birinin erişimi olduğunu düşünürseniz bize bildirin.',
      s2h: '2. Organizatörler',
      s2p1:
        'Organizatörler kendi etkinliklerinden sorumludur: açıklama, tarih, mekân, kapasite ve etkinliği gerçekten yürütmek. MeetPoint listeleme ve bilet araçları sağlar — listedeki etkinliklerin organizatörü değildir ve onları düzenlemez.',
      s2p2: 'Etkinlik bilgileri doğru olmalıdır. Katılımcının ne satın aldığını yanlış yansıtan ilanlar kaldırılabilir.',
      s3h: '3. Biletler ve giriş',
      s3p1: 'Bilet, düzenlendiği etkinliğe bir kişinin giriş hakkını verir. Biletler kapıda kontrol edilir ve her biri bir kez kullanılabilir.',
      s3p2: 'Etkinliklerin kapasite limiti vardır. Etkinlik dolduğunda daha fazla bilet verilmez.',
      s4h: '4. İptaller ve iadeler',
      s4p1: 'Katılımcılar etkinlik başlamadan önce istedikleri zaman rezervasyonu iptal edebilir.',
      s4p2:
        'Organizatör etkinliği iptal eder veya önemli ölçüde değiştirirse — farklı tarih, farklı şehir — katılımcılar o bilet için ödedikleri tutarın iadesini alır.',
      s5h: '5. Yapılmaması gerekenler',
      s5p1:
        'MeetPoint\'i yasadışı veya hakkınız olmayan etkinlikler listelemek, biletleri platform dışında yeniden satmak, başkalarının verilerini toplu indirmek veya size ait olmayan platform bölümlerine — başkalarının hesapları, admin konsolu veya personel araçları — erişmeye çalışmak için kullanmayın.',
      s6h: '6. Askıya alma',
      s6p1:
        'Bu şartları ihlal eden hesaplar askıya alınabilir. Makul olduğunda nedenini açıklar ve önce yanıt verme şansı veririz.',
      s7h: '7. Kullanılabilirlik',
      s7p1Before: 'MeetPoint\'i kullanılabilir ve çalışır tutmayı hedefliyoruz, ancak hiç kesilmeyeceğini garanti etmiyoruz. Planlı ve plansız kesintiler',
      statusLink: 'durum sayfasında',
      s7p1After: ' bildirilir.',
      s8h: '8. Bu şartlardaki değişiklikler',
      s8p1:
        'Platform değiştikçe bu şartlar da değişebilir. Değiştiğinde sayfanın üstündeki tarih güncellenir. Değişiklikten sonra MeetPoint\'i kullanmaya devam etmek yeni şartların geçerli olduğu anlamına gelir.',
      s9h: '9. İletişim',
      s9p1Before: 'Bu şartlarla ilgili sorular',
      supportLink: 'destek formu',
      s9p1Mid: 'üzerinden iletilebilir. Verilerinizin nasıl işlendiği ayrıca',
      privacyLink: 'gizlilik politikasında',
      s9p1After: ' açıklanır.',
      disclaimer:
        'MeetPoint ders projesi olarak geliştirilmiş bir öğrenci projesidir. Bu sayfa sade dilde bir şablondur, hukuki tavsiye değildir ve gerçek etkinlikler için kullanılmadan önce bir avukat tarafından incelenmelidir.',
    },
    privacy: {
      eyebrow: 'Yasal',
      title: 'Gizlilik Politikası',
      introBefore: 'MeetPoint\'in ne topladığı, neden topladığı ve ne toplamadığı. Son güncelleme:',
      lastUpdated: 'Ağustos 2026',
      s1h: '1. Ne topluyoruz',
      s1accountLabel: 'Hesap bilgileri.',
      s1account:
        'Kayıt olduğunuzda e-posta adresinizi, şifrenizi ve hesabın katılımcı mı organizatör mü olduğunu saklarız. Profilinize ad yazarsanız onu da saklarız. Şifreler kimlik doğrulama sağlayıcımız tarafından işlenir ve okunabilir formda saklanmaz.',
      s1supportLabel: 'Destek mesajları.',
      s1support:
        'Destek formu üzerinden yazdığınızda gönderdiğiniz ad, e-posta, konu ve mesajı yanıt verebilmek ve neyin yanıtlandığını takip edebilmek için saklarız.',
      s1sessionLabel: 'Oturum verisi.',
      s1session:
        'Tarayıcınız her sayfada giriş yapmanızı istememek için bir oturum belirteci tutar. Çıkış yaptığınızda silinir.',
      s2h: '2. Ne toplamıyoruz',
      s2cardLabel: 'Kart bilgileri asla saklanmaz.',
      s2card:
        'Ödeme formu akışı göstermek içindir — hiçbir ücret alınmaz ve yazdıklarınız tarayıcınızdan çıkmaz.',
      s2p2: 'Reklam takipçileri kullanmıyoruz, reklamverenler için profil oluşturmuyoruz ve hakkınızdaki hiçbir şeyi kimseye satmıyoruz.',
      s3h: '3. Neden tutuyoruz',
      s3p1:
        'Hesap bilgileri giriş yapabilmeniz, rezervasyonlarınızın size bağlanması ve organizatörlerin kaç kişinin geleceğini bilmesi için vardır. Destek mesajları birinin gerçekten yanıt verebilmesi içindir.',
      s3p2: 'Verilerinizi bu iki amaç dışında beklenmedik bir şey için kullanmıyoruz.',
      s4h: '4. Başka kim görür',
      s4p1:
        'İki hizmet bizim adımıza veri işler: hesapları ve destek mesajlarını saklayan barındırma ve kimlik doğrulama sağlayıcımız ile destek yanıtlarını ileten e-posta sağlayıcısı. Yalnızca talimatlarımız doğrultusunda ve başka amaçla hareket ederler.',
      s4p2:
        'Organizatörler etkinliklerini yürütmek için gereken katılımcı bilgilerini görür — listede kim var ve kim check-in yaptı. Şifrenizi veya hesap ayarlarınızı görmezler.',
      s5h: '5. Ne kadar saklıyoruz',
      s5p1:
        'Hesap bilgileri hesabınız varken tutulur. Destek mesajları takip sorularını yanıtlamaya yaradığı sürece tutulur. Hesabınızı silmemizi isteyin; zorunlu tutulması gerekenler dışında bilgilerinizi kaldırırız.',
      s6h: '6. Seçenekleriniz',
      s6p1Before: 'Adınızı',
      profileLink: 'profil sayfanızdan',
      s6p1Mid: 'görebilir ve değiştirebilir, şifrenizi aynı ekrandan sıfırlayabilirsiniz. Verilerinizin bir kopyası veya silinmesi için',
      supportLink: 'destek formu',
      s6p1After: 'üzerinden bize yazın.',
      s7h: '7. Bu politikadaki değişiklikler',
      s7p1: 'Topladıklarımız değişirse bu sayfa da değişir ve üstteki tarih güncellenir.',
      s8h: '8. İletişim',
      s8p1Before: 'Verilerinizle ilgili sorular',
      s8SupportLink: 'destek formu',
      s8p1Mid: 'üzerinden iletilir. Platformu kullanma kuralları',
      termsLink: 'kullanım şartlarında',
      s8p1After: 'yer alır.',
      disclaimer:
        'MeetPoint ders projesi olarak geliştirilmiş bir öğrenci projesidir. Bu sayfa uygulamanın bugün gerçekten ne yaptığını anlatır, ancak sade dilde bir şablondur — gerçek kişisel verileri işlemeden önce incelenmelidir.',
    },
  },
  en: {
    aboutUs: {
      eyebrow: 'About MeetPoint',
      titleLine1: 'Discover more.',
      titleHighlight: 'Experience more.',
      intro:
        'MeetPoint is an event discovery platform that brings people and experiences together in one place. We make it easier to find events that match your interests and discover something new.',
      whatWeDoTitle: 'What We Do?',
      whatWeDoBody:
        'MeetPoint helps you discover events, explore different categories, join experiences, and find opportunities to connect with people who share your interests.',
      whyTitle: 'Why MeetPoint?',
      whyBody:
        "Finding the right event shouldn't be complicated. MeetPoint brings events and people together to make discovering new experiences simpler, easier, and more enjoyable.",
      visionTitle: 'Our Vision',
      visionBody:
        'We believe every event can be the beginning of a new experience, connection, or idea. Our vision is to bring people, communities, and meaningful events together in one place.',
    },
    pricing: {
      eyebrow: 'Pricing',
      titleLine1: 'Free to start.',
      titleHighlight: 'Pay when you sell.',
      intro:
        'Publishing an event costs nothing. You only pay when you charge for tickets, so a free meetup stays free.',
      mostPopular: 'Most popular',
      plans: [
        {
          name: 'Community',
          price: 'Free',
          cadence: 'for free events',
          summary:
            'Everything you need to publish a free event and get people through the door.',
          features: [
            'Unlimited free events',
            'Up to 200 attendees per event',
            'Event page with categories and search',
            'QR check-in with one staff account',
          ],
          cta: 'Start organizing',
        },
        {
          name: 'Organizer',
          price: '5%',
          cadence: 'per paid ticket',
          summary:
            'For teams selling tickets who need more capacity and more people on the door.',
          features: [
            'Everything in Community',
            'Paid tickets with tiers (Student, VIP, VIP+)',
            'Up to 5,000 attendees per event',
            'Unlimited staff accounts and shift calendar',
            'Attendee list and check-in reports',
          ],
          cta: 'Start organizing',
        },
        {
          name: 'Partner',
          price: 'Custom',
          cadence: 'talk to us',
          summary:
            'For venues and festivals running recurring events across multiple cities.',
          features: [
            'Everything in Organizer',
            'No attendee cap',
            'Multiple organizer accounts under one venue',
            'Priority support',
          ],
          cta: 'Contact us',
        },
      ],
      faq: [
        {
          q: 'What counts as a paid ticket?',
          a: 'Any ticket with a price above zero. Free tiers on a paid event — like a free entry alongside VIP — are not charged.',
        },
        {
          q: 'Can I switch plans later?',
          a: 'Yes. Plans apply per event, so you can run a free meetup on Community and a ticketed conference on Organizer in the same month.',
        },
      ],
      disclaimer:
        'MeetPoint is a student project. The plans above are illustrative — no payment is processed anywhere in the app.',
      organizerFaqLink: 'Organizer FAQ',
    },
    contact: {
      eyebrow: 'Contact',
      titleLine1: 'Talk to us.',
      titleHighlight: 'We read everything.',
      intro:
        'Pick the route that matches your question — it gets to the right place faster than a general inbox.',
      channels: [
        {
          title: 'Support',
          description:
            'Problems with a ticket, a payment, or your account. We reply by email within one business day.',
          action: 'Open the support form',
        },
        {
          title: 'Organizing an event',
          description:
            'Questions about listing an event, ticket tiers, or staff check-in accounts.',
          action: 'Read the organizer FAQ',
        },
        {
          title: 'Venues and partnerships',
          description:
            'Recurring events across multiple cities, or a venue that needs several organizer accounts.',
          action: 'See Partner plan',
        },
      ],
      replyTitle: 'When to expect a reply',
      replyP1:
        'Support messages are answered within one business day. If your event starts within the next 24 hours, say so in the message — those move to the front of the queue.',
      replyP2Before: 'Before writing in, it is worth checking',
      statusLink: 'the status page',
      replyP2After: ' — if something platform-wide is going on, it shows up there first.',
    },
    status: {
      badge: 'MeetPoint Status',
      title: 'Everything is ready.',
      intro: "Check the current availability of MeetPoint's main features and services.",
      overallTitle: 'All systems operational',
      overallBody: "MeetPoint's main features are currently available.",
      operational: 'Operational',
      servicesTitle: 'MeetPoint Services',
      servicesSubtitle: 'Current status of the main platform features',
      services: [
        {
          name: 'MeetPoint Platform',
          description: 'Core platform experience',
        },
        {
          name: 'Event Discovery',
          description: 'Search and explore available events',
        },
        {
          name: 'Account & Authentication',
          description: 'Secure account access and sign-in',
        },
        {
          name: 'Tickets & Payments',
          description: 'Ticket booking and payment services',
        },
      ],
      footnote: 'MeetPoint is designed to keep your event experience simple and seamless.',
    },
    terms: {
      eyebrow: 'Legal',
      title: 'Terms of Service',
      introBefore:
        'These terms cover how MeetPoint may be used, by both the people attending events and the people organizing them. Last updated',
      lastUpdated: 'August 2026',
      s1h: '1. Using MeetPoint',
      s1p1:
        'MeetPoint is a platform for discovering, listing, and attending events. Browsing events does not require an account; booking a ticket or organizing an event does.',
      s1p2:
        'You are responsible for what happens under your account, including keeping your password to yourself. Tell us if you think someone else has access to it.',
      s2h: '2. Organizers',
      s2p1:
        'Organizers are responsible for their own events: the description, the date, the venue, the capacity, and actually running the thing. MeetPoint provides the listing and ticketing tools — it is not the organizer of the events listed on it and does not host them.',
      s2p2:
        'Event information must be accurate. Listings that misrepresent what an attendee is buying may be removed.',
      s3h: '3. Tickets and entry',
      s3p1:
        'A ticket grants entry to one person for the event it was issued for. Tickets are checked at the door and each one can be used once.',
      s3p2: 'Events have a capacity limit. Once an event is full, no further tickets are issued for it.',
      s4h: '4. Cancellations and refunds',
      s4p1: 'Attendees may cancel a booking at any time before the event starts.',
      s4p2:
        'If an organizer cancels or materially changes an event — a different date, a different city — attendees are entitled to a refund of what they paid for that ticket.',
      s5h: '5. What you may not do',
      s5p1:
        "Do not use MeetPoint to list events that are illegal or that you have no right to run, to resell tickets outside the platform, to scrape or bulk-download other people's data, or to attempt to reach parts of the platform that are not yours — other people's accounts, the admin console, or staff tools.",
      s6h: '6. Suspension',
      s6p1:
        'Accounts that break these terms may be suspended. Where it is reasonable to do so, we will say why and give you a chance to respond first.',
      s7h: '7. Availability',
      s7p1Before:
        'We aim to keep MeetPoint available and working, but we do not promise it will never be down. Planned and unplanned interruptions are reported on',
      statusLink: 'the status page',
      s7p1After: '.',
      s8h: '8. Changes to these terms',
      s8p1:
        'These terms may change as the platform changes. When they do, the date at the top of this page is updated. Continuing to use MeetPoint after a change means the new terms apply.',
      s9h: '9. Getting in touch',
      s9p1Before: 'Questions about these terms can go through the',
      supportLink: 'support form',
      s9p1Mid: '. How your data is handled is covered separately in the',
      privacyLink: 'privacy policy',
      s9p1After: '.',
      disclaimer:
        'MeetPoint is a student project built for coursework. This page is a plain-language template, not legal advice, and it has not been reviewed by a lawyer — it would need to be before the platform was used for real events.',
    },
    privacy: {
      eyebrow: 'Legal',
      title: 'Privacy Policy',
      introBefore: 'What MeetPoint collects, why it collects it, and what it does not collect. Last updated',
      lastUpdated: 'August 2026',
      s1h: '1. What we collect',
      s1accountLabel: 'Account details.',
      s1account:
        'When you sign up we store your email address and your password, and whether the account is an attendee or an organizer. If you fill in your name on your profile, we store that too. Passwords are handled by our authentication provider and are never stored in a readable form.',
      s1supportLabel: 'Support messages.',
      s1support:
        'When you write to us through the support form we store the name, email address, topic, and message you submitted, so we can reply and keep track of what has been answered.',
      s1sessionLabel: 'Session data.',
      s1session:
        'Your browser keeps a sign-in token so you are not asked to log in on every page. It is cleared when you sign out.',
      s2h: '2. What we do not collect',
      s2cardLabel: 'Card details are never stored.',
      s2card:
        'The checkout form exists to demonstrate the flow — nothing is charged, and what you type into it never leaves your browser.',
      s2p2:
        'We do not use advertising trackers, we do not build profiles for advertisers, and we do not sell anything about you to anyone.',
      s3h: '3. Why we hold it',
      s3p1:
        'Account details exist so you can sign in, so your bookings can be tied to you, and so organizers know how many people are coming. Support messages exist so someone can actually answer you.',
      s3p2: 'We do not use your data for anything you would not expect from those two purposes.',
      s4h: '4. Who else sees it',
      s4p1:
        'Two services process data on our behalf: our hosting and authentication provider, which stores accounts and support messages, and an email provider, which delivers support replies. They act on our instructions and for no other purpose.',
      s4p2:
        "Organizers see the attendee information needed to run their event — who is on the list and who has checked in. They do not get your password or your account settings.",
      s5h: '5. How long we keep it',
      s5p1:
        'Account details are kept while your account exists. Support messages are kept while they are useful for answering follow-up questions. Ask us to delete your account and we remove your details, other than anything we are required to retain.',
      s6h: '6. Your choices',
      s6p1Before: 'You can see and change your name from your',
      profileLink: 'profile page',
      s6p1Mid: ', and reset your password from the same screen. For a copy of your data, or to have it deleted, write to us through the',
      supportLink: 'support form',
      s6p1After: '.',
      s7h: '7. Changes to this policy',
      s7p1: 'If what we collect changes, this page changes with it and the date at the top is updated.',
      s8h: '8. Getting in touch',
      s8p1Before: 'Questions about your data go through the',
      s8SupportLink: 'support form',
      s8p1Mid: '. The rules for using the platform are in the',
      termsLink: 'terms of service',
      s8p1After: '.',
      disclaimer:
        'MeetPoint is a student project built for coursework. This page describes what the application actually does today, but it is a plain-language template rather than legal advice — it would need review before the platform handled real personal data.',
    },
  },
} as const

export type PageContent = (typeof pageContent)[Lang]
