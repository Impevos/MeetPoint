import type { Lang } from './messages'

/** Worker console (`/worker/*`) — MEET-6 global i18n */
export const workerMessages = {
  tr: {
    common: {
      logout: 'Çıkış yap',
      checkInTitle: 'Görevli Check-In',
      close: 'Kapat',
    },
    tabs: {
      dashboard: 'Kontrol paneli',
      checkin: 'Check-In',
      calendar: 'Takvim',
    },
    dashboard: {
      noEvents: 'Henüz atanmış etkinliğiniz yok. Atama için bir adminle iletişime geçin.',
      yourEvents: 'Etkinlikleriniz',
      yourEventsDesc: 'Katılımcı check-in\'i için atandığınız etkinlikler.',
      checkIn: 'Check-In',
      checkedInProgress: '{checkedIn} / {total} check-in yapıldı',
    },
    checkin: {
      ofTotalCheckedIn: '/ {total} check-in yapıldı',
      scanNext: 'Sonraki bileti tara',
      scanQr: 'QR kodu tara',
      startCamera: 'Kamerayı başlat',
      stopCamera: 'Kamerayı durdur',
      scanHint: 'Bilet QR kodunu taramak için kamerayı başlatın.',
      enterPnr: 'PNR gir',
      enterPnrDesc: 'QR kod taranmıyorsa katılımcıyı PNR ile check-in yapın.',
      pnrPlaceholder: 'örn. GDS-4F2K',
      checkIn: 'Check-In',
      recentCheckIns: 'Son check-in\'ler',
      sampleTickets: 'Test için örnek biletler',
      sampleTicketsDesc:
        'Gerçek bir taramayı test etmek için kamerayı (başka bir cihazdan veya ekrandan) bunlardan birine yöneltin.',
    },
    results: {
      checkedIn: 'Check-in yapıldı —',
      alreadyCheckedIn: 'Zaten check-in yapılmış —',
      wrongEvent: 'Yanlış etkinlik —',
      wrongEventDetail: 'Bu bilet farklı bir etkinlik için, {eventTitle} için değil.',
      notFound: 'Bilet bulunamadı',
      notFoundDetail: '"{input}" herhangi bir bille eşleşmiyor.',
      pnr: 'PNR',
    },
    calendar: {
      assignedEvent: 'Etkinliğe atandı',
      markedUnavailable: 'Müsait değil işaretlendi',
      assignedDaysHint: 'Atanan günler müsait değil olarak işaretlenemez — önce etkinlik atamasını kaldırın.',
    },
    schedule: {
      title: 'Ekip programı',
      previousWeek: 'Önceki hafta',
      nextWeek: 'Sonraki hafta',
      today: 'Bugün',
      staff: 'Personel',
      you: 'Sen',
      unavailable: 'Müsait değil',
      legendAssigned: 'Atanan etkinlik',
      legendUnavailable: 'Müsait değil',
      legendHint: 'Müsait olmadığınızı işaretlemek için satırınızdaki boş bir güne tıklayın.',
    },
    scanner: {
      cameraError: 'Kamera erişimi reddedildi veya kullanılamıyor.',
    },
  },
  en: {
    common: {
      logout: 'Log Out',
      checkInTitle: 'Worker Check-In',
      close: 'Close',
    },
    tabs: {
      dashboard: 'Dashboard',
      checkin: 'Check-In',
      calendar: 'Calendar',
    },
    dashboard: {
      noEvents: 'You have no assigned events yet. Contact an admin to get assigned.',
      yourEvents: 'Your Events',
      yourEventsDesc: "Events you're assigned to check attendees in for.",
      checkIn: 'Check In',
      checkedInProgress: '{checkedIn} of {total} checked in',
    },
    checkin: {
      ofTotalCheckedIn: 'of {total} checked in',
      scanNext: 'Scan Next Ticket',
      scanQr: 'Scan QR Code',
      startCamera: 'Start Camera',
      stopCamera: 'Stop Camera',
      scanHint: 'Start the camera to scan a ticket QR code.',
      enterPnr: 'Enter PNR',
      enterPnrDesc: "If the QR code won't scan, check the attendee in with their PNR.",
      pnrPlaceholder: 'e.g. GDS-4F2K',
      checkIn: 'Check In',
      recentCheckIns: 'Recent Check-Ins',
      sampleTickets: 'Sample tickets for testing',
      sampleTicketsDesc:
        'Point the camera (from another device or screen) at one of these to test a real scan.',
    },
    results: {
      checkedIn: 'Checked in —',
      alreadyCheckedIn: 'Already checked in —',
      wrongEvent: 'Wrong event —',
      wrongEventDetail: 'This ticket is for a different event, not {eventTitle}.',
      notFound: 'Ticket not found',
      notFoundDetail: '"{input}" doesn\'t match any ticket.',
      pnr: 'PNR',
    },
    calendar: {
      assignedEvent: 'Assigned to an event',
      markedUnavailable: 'Marked unavailable',
      assignedDaysHint: "Assigned days can't be marked unavailable — unassign the event first.",
    },
    schedule: {
      title: 'Team Schedule',
      previousWeek: 'Previous week',
      nextWeek: 'Next week',
      today: 'Today',
      staff: 'Staff',
      you: 'You',
      unavailable: 'Unavailable',
      legendAssigned: 'Assigned event',
      legendUnavailable: 'Unavailable',
      legendHint: 'Click an empty day in your row to mark yourself unavailable.',
    },
    scanner: {
      cameraError: 'Camera access denied or unavailable.',
    },
  },
} satisfies Record<Lang, Record<string, unknown>>

export type WorkerMessages = (typeof workerMessages)['tr']
