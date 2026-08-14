/** MEET-6 — tek dosyada i18n + tema (global dil/tema) */
import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import {
  formatAttendees,
  type EventCategory,
  type EventItem,
} from './data/events'
import type { Budget, Mood, Timing } from './data/assistant'



export type Lang = 'tr' | 'en'

/** Organizer workspace (`/organizer/*`) — MEET-6 */
export const organizerMessages = {
  tr: {
    overview: 'Genel bakış',
    profile: 'Profil',
    settings: 'Ayarlar',
    workspace: 'Workspace',
    demoMode: 'Demo modu',
    signOut: 'Çıkış yap',
    overviewEyebrow: 'KONTROL PANELİ',
    overviewDesc: 'Etkinlik performansını, bilet satışını ve check-in özetini tek yerden takip et.',
    metricsWaiting: 'Etkinlik verisi gelince sayılar güncellenir.',
    goToProfile: 'Profile git',
    activeEvents: 'Aktif etkinlikler',
    ticketsSold: 'Satılan biletler',
    attendees: 'Katılımcılar',
    todayCheckins: 'Bugünkü check-in',
    noDataYet: 'Henüz veri yok',
    openMetric: 'Detayı aç',
    metricRangeLabel: 'Tarih aralığı',
    metricRange7: '7 gün',
    metricRange30: '30 gün',
    metricRange90: '90 gün',
    metricRange180: '6 ay',
    metricRange365: '1 yıl',
    metricRangeAll: 'Tümü',
    metricModalSnapshot: 'Anlık değer',
    metricModalRangeTotal: 'Aralık toplamı',
    metricModalEmpty: 'Bu aralıkta gösterilecek veri yok. Etkinlik verisi gelince grafik dolacak.',
    metricModalHint: 'Grafik, etkinlik ve bilet verisi bağlanınca güncellenir.',
    metricModalClose: 'Kapat',
    recentActivity: 'Son aktiviteler',
    activityEmpty: 'Satış ve check-in kayıtları etkinlik verisi gelince burada görünür.',
    profileTitle: 'Profil',
    profileDesc: 'Kişisel bilgilerini ve organizasyon kimliğini yönet.',
    unnamed: 'Kullanıcı',
    tabPersonal: 'Profil',
    tabPersonalSub: 'Ad, e-posta, telefon, adres ve fotoğraf',
    tabOrg: 'Organizasyon',
    tabOrgSub: 'Kurum adı ve iletişim',
    personalTitle: 'Profil',
    personalDesc: 'Ad, e-posta, telefon, adres ve profil fotoğrafın.',
    fullName: 'Ad soyad',
    email: 'E-posta',
    phone: 'Telefon',
    address: 'Adres',
    avatar: 'Profil fotoğrafı',
    uploadPhoto: 'Fotoğraf seç',
    removePhoto: 'Kaldır',
    orgTitle: 'Organizasyon',
    orgDesc: 'Kurum bilgilerini güncelle.',
    orgName: 'Kurum adı',
    orgEmail: 'Kurum e-posta',
    orgPhone: 'Kurum telefon',
    orgAddress: 'Kurum adresi',
    orgLogo: 'Kurum logosu',
    unsaved: 'Kaydedilmemiş değişiklikler var',
    discard: 'Geri al',
    update: 'Profil bilgilerini güncelle',
    saved: 'Kaydedildi.',
    discarded: 'Değişiklikler geri alındı.',
    nameRequired: 'Ad soyad zorunlu.',
    emailRequired: 'Geçerli bir e-posta gir.',
    phoneInvalid: 'Telefon numarası geçerli değil.',
    imageTooLarge: 'Görsel en fazla 200 KB olabilir.',
    settingsTitle: 'Ayarlar',
    settingsDesc: 'Dil, görünüm, bildirim ve güvenlik tercihlerini yönet.',
    language: 'Dil',
    theme: 'Görünüm',
    light: 'Açık',
    dark: 'Koyu',
    system: 'Sistem',
    themeToLight: 'Açık temaya geç',
    themeToDark: 'Koyu temaya geç',
    notifications: 'Bildirimler',
    notifyEmail: 'E-posta bildirimleri',
    notifyPush: 'Anlık bildirimler',
    notifyMarketing: 'Pazarlama e-postaları',
    security: 'Güvenlik',
    changePassword: 'Şifre değiştir',
    currentPassword: 'Mevcut şifre',
    newPassword: 'Yeni şifre',
    confirmPassword: 'Yeni şifre (tekrar)',
    savePassword: 'Şifreyi kaydet',
    passwordUpdated: 'Şifre güncellendi (demo).',
    passwordMismatch: 'Yeni şifreler eşleşmiyor.',
    passwordTooShort: 'Yeni şifre en az 8 karakter olmalı.',
    passwordRequired: 'Mevcut ve yeni şifreyi doldur.',
    twoFactor: 'İki adımlı doğrulama',
    twoFactorHint: 'Demo: gerçek SMS/Authenticator bağlı değil.',
    privacy: 'Gizlilik',
    exportData: 'Verilerimi dışa aktar',
    exportDone: 'Profil JSON indirildi.',
    deleteAccount: 'Hesabı sil',
    deleteConfirm: 'Demo hesap silme onayı. Devam edilsin mi?',
    deleteDone: 'Hesap silme isteği alındı (demo).',
    demoBanner: 'Demo modu: veriler tarayıcıda saklanır.',
  },
  en: {
    overview: 'Overview',
    profile: 'Profile',
    settings: 'Settings',
    workspace: 'Workspace',
    demoMode: 'Demo mode',
    signOut: 'Sign out',
    overviewEyebrow: 'CONTROL PANEL',
    overviewDesc: 'Track event performance, ticket sales and check-ins in one place.',
    metricsWaiting: 'Numbers update once event data is available.',
    goToProfile: 'Go to profile',
    activeEvents: 'Active events',
    ticketsSold: 'Tickets sold',
    attendees: 'Attendees',
    todayCheckins: 'Check-ins today',
    noDataYet: 'No data yet',
    openMetric: 'Open details',
    metricRangeLabel: 'Date range',
    metricRange7: '7 days',
    metricRange30: '30 days',
    metricRange90: '90 days',
    metricRange180: '6 months',
    metricRange365: '1 year',
    metricRangeAll: 'All',
    metricModalSnapshot: 'Snapshot',
    metricModalRangeTotal: 'Range total',
    metricModalEmpty: 'No data for this range yet. The chart fills once event data exists.',
    metricModalHint: 'Chart updates when event and ticket data is connected.',
    metricModalClose: 'Close',
    recentActivity: 'Recent activity',
    activityEmpty: 'Sales and check-in records appear here once event data exists.',
    profileTitle: 'Profile',
    profileDesc: 'Manage personal details and organization identity.',
    unnamed: 'User',
    tabPersonal: 'Profile',
    tabPersonalSub: 'Name, email, phone, address and photo',
    tabOrg: 'Organization',
    tabOrgSub: 'Company name and contact',
    personalTitle: 'Profile',
    personalDesc: 'Your name, email, phone, address and profile photo.',
    fullName: 'Full name',
    email: 'Email',
    phone: 'Phone',
    address: 'Address',
    avatar: 'Profile photo',
    uploadPhoto: 'Choose photo',
    removePhoto: 'Remove',
    orgTitle: 'Organization',
    orgDesc: 'Update organization details.',
    orgName: 'Organization name',
    orgEmail: 'Organization email',
    orgPhone: 'Organization phone',
    orgAddress: 'Organization address',
    orgLogo: 'Organization logo',
    unsaved: 'You have unsaved changes',
    discard: 'Discard',
    update: 'Update profile',
    saved: 'Saved.',
    discarded: 'Changes discarded.',
    nameRequired: 'Full name is required.',
    emailRequired: 'Enter a valid email.',
    phoneInvalid: 'Phone number is invalid.',
    imageTooLarge: 'Image must be 200 KB or smaller.',
    settingsTitle: 'Settings',
    settingsDesc: 'Manage language, appearance, notifications and security.',
    language: 'Language',
    theme: 'Appearance',
    light: 'Light',
    dark: 'Dark',
    system: 'System',
    themeToLight: 'Switch to light theme',
    themeToDark: 'Switch to dark theme',
    notifications: 'Notifications',
    notifyEmail: 'Email notifications',
    notifyPush: 'Push notifications',
    notifyMarketing: 'Marketing emails',
    security: 'Security',
    changePassword: 'Change password',
    currentPassword: 'Current password',
    newPassword: 'New password',
    confirmPassword: 'Confirm new password',
    savePassword: 'Save password',
    passwordUpdated: 'Password updated (demo).',
    passwordMismatch: 'New passwords do not match.',
    passwordTooShort: 'New password must be at least 8 characters.',
    passwordRequired: 'Fill in current and new password.',
    twoFactor: 'Two-factor authentication',
    twoFactorHint: 'Demo: no real SMS/Authenticator yet.',
    privacy: 'Privacy',
    exportData: 'Export my data',
    exportDone: 'Profile JSON downloaded.',
    deleteAccount: 'Delete account',
    deleteConfirm: 'Demo delete confirmation. Continue?',
    deleteDone: 'Delete request recorded (demo).',
    demoBanner: 'Demo mode: data is stored in the browser.',
  },
} as const

export type OrganizerMessages = (typeof organizerMessages)[Lang]



/** Admin panel (`/admin/*`) — MEET-6 global i18n */
export const adminMessages = {
  tr: {
    nav: {
      dashboard: 'Kontrol paneli',
      users: 'Kullanıcılar',
      workers: 'Görevliler',
      events: 'Etkinlikler',
      finance: 'Finans',
      reports: 'Raporlar',
      settings: 'Ayarlar',
    },
    common: {
      search: 'Ara',
      noResults: 'Sonuç bulunamadı',
      logout: 'Çıkış yap',
      helpCenter: 'Yardım merkezi',
      workspaceTitle: 'Admin çalışma alanı',
      openMenu: 'Menüyü aç',
      close: 'Kapat',
      view: 'Görüntüle',
      exportData: 'Veriyi dışa aktar',
      exportCsv: 'CSV dışa aktar',
      viewAll: 'Tümünü gör',
      details: 'Detaylar',
      allStatuses: 'Tüm durumlar',
      allRoles: 'Tüm roller',
      allTypes: 'Tüm türler',
      allCategories: 'Tüm kategoriler',
      userSingular: 'kullanıcı',
      userPlural: 'kullanıcı',
      workerSingular: 'görevli',
      workerPlural: 'görevli',
      eventSingular: 'etkinlik',
      eventPlural: 'etkinlik',
      via: 'aracılığıyla',
      temp: 'Geçici',
      unavailable: '— müsait değil',
    },
    roles: {
      attendee: 'Katılımcı',
      organizer: 'Organizer',
      admin: 'Admin',
      all: 'Tümü',
    },
    userStatus: {
      active: 'Aktif',
      pending: 'Beklemede',
      suspended: 'Askıya alındı',
    },
    workerStatus: {
      active: 'Aktif',
      passive: 'Pasif',
    },
    workerType: {
      staff: 'Personel',
      organizerProvided: 'Organizer sağladı',
      organizerProvidedOption: 'Organizer sağladı (geçici)',
    },
    eventStatus: {
      live: 'Yayında',
      full: 'Dolu',
      unlisted: 'Listelenmiyor',
    },
    payoutStatus: {
      paid: 'Ödendi',
      processing: 'İşleniyor',
      pending: 'Beklemede',
      onHold: 'Bekletmede',
    },
    reportSeverity: {
      critical: 'Kritik',
      high: 'Yüksek',
      normal: 'Normal',
    },
    reportState: {
      open: 'Açık',
      resolved: 'Çözüldü',
      dismissed: 'Reddedildi',
    },
    reportKind: {
      event: 'Etkinlik',
      user: 'Kullanıcı',
      organizer: 'Organizer',
    },
    panel: {
      title: 'Platform özeti',
      subtitle: 'Gerçek zamanlı metrikler ve yönetim görevleri.',
      totalUsers: 'Toplam kullanıcı',
      totalOrganizers: 'Toplam organizer',
      activeEvents: 'Aktif etkinlikler',
      totalRevenue: 'Toplam gelir',
      pendingApplications: 'Bekleyen başvurular',
      deny: 'Reddet',
      review: 'İncele',
      recentReports: 'Son raporlar',
      suspiciousActivity: 'Şüpheli etkinlik aktivitesi',
      suspiciousDetail:
        '"Global Crypto Summit 2024" son bir saatte 15 spam raporu aldı. Acil inceleme gerekiyor.',
      takeAction: 'Müdahale et',
      systemHealth: 'Sistem sağlığı',
      apiLatency: 'API gecikmesi',
      apiLatencyValue: '45ms (Optimal)',
      databaseLoad: 'Veritabanı yükü',
      storageCapacity: 'Depolama kapasitesi',
      storageWarning: '85% (Uyarı)',
    },
    users: {
      title: 'Kullanıcılar',
      subtitle: 'Platformdaki tüm hesapları ara, incele ve yönet.',
      organizers: 'Organizerlar',
      pendingApproval: 'Onay bekleyen',
      suspended: 'Askıya alınan',
      searchPlaceholder: 'Ad veya e-posta ara',
      empty: 'Bu filtrelere uyan kullanıcı yok.',
      colUser: 'Kullanıcı',
      colRole: 'Rol',
      colStatus: 'Durum',
      colJoined: 'Katılım',
      colEvents: 'Etkinlikler',
      colActions: 'İşlemler',
      suspend: 'Askıya al',
      restore: 'Geri yükle',
    },
    workers: {
      title: 'Görevliler',
      subtitle: 'Check-in personelini etkinliklere ata ve hesap erişimini yönet.',
      activeWorkers: 'Aktif görevliler',
      passive: 'Pasif',
      organizerProvided: 'Organizer sağladı',
      assignedToEvent: 'Etkinliğe atanan',
      addWorker: 'Görevli ekle',
      name: 'Ad',
      namePlaceholder: 'Görevli adı',
      email: 'E-posta',
      emailPlaceholder: 'worker@example.com',
      accountType: 'Hesap türü',
      assignToEvent: 'Etkinliğe ata',
      providedBy: 'Sağlayan (organizer)',
      providedByPlaceholder: 'Organizer / ekip adı',
      temporaryHint:
        'Bu hesap geçici olarak işaretlenecek — etkinlik bittikten sonra Pasif yapmayı unutmayın.',
      createAccount: 'Görevli hesabı oluştur',
      searchPlaceholder: 'Ad veya e-posta ara',
      empty: 'Bu filtrelere uyan görevli yok.',
      colWorker: 'Görevli',
      colType: 'Tür',
      colStatus: 'Durum',
      colAssignedEvents: 'Atanan etkinlikler',
      colActions: 'İşlemler',
      unassigned: 'Atanmamış',
      unassign: 'Atamayı kaldır',
      chooseEvent: 'Etkinlik seç…',
      assignEvent: '+ Etkinliğe ata',
      calendar: 'Takvim',
      setPassive: 'Pasif yap',
      reactivate: 'Yeniden etkinleştir',
      calendarTitle: ' takvimi',
    },
    events: {
      title: 'Etkinlikler',
      subtitle: 'Yayınlanan etkinlikleri, kapasiteyi ve görünürlüğü yönet.',
      publicView: 'Herkese açık görünüm',
      totalEvents: 'Toplam etkinlik',
      totalAttendees: 'Toplam katılımcı',
      atCapacity: 'Kapasitede',
      unlisted: 'Listelenmiyor',
      searchPlaceholder: 'Başlık veya organizer ara',
      empty: 'Bu filtrelere uyan etkinlik yok.',
      colEvent: 'Etkinlik',
      colOrganizer: 'Organizer',
      colDate: 'Tarih',
      colCapacity: 'Kapasite',
      colPrice: 'Fiyat',
      colStatus: 'Durum',
      colActions: 'İşlemler',
      relist: 'Yeniden listele',
      unlist: 'Listeden kaldır',
    },
    finance: {
      title: 'Finans',
      subtitle: 'Gelir, hizmet ücretleri ve organizer ödemeleri.',
      releasePending: 'Bekleyen ödemeleri serbest bırak',
      totalRevenue: 'Toplam gelir',
      serviceFees: 'Hizmet ücretleri',
      pendingPayouts: 'Bekleyen ödemeler',
      refunded: 'İade edilen',
      payouts: 'Ödemeler',
      empty: 'Bu durumda ödeme yok.',
      colOrganizer: 'Organizer',
      colAmount: 'Tutar',
      colFee: 'Ücret',
      colStatus: 'Durum',
      colDate: 'Tarih',
      colActions: 'İşlemler',
      revenueByCategory: 'Kategoriye göre gelir',
    },
    reports: {
      title: 'Raporlar',
      subtitle: 'Etkinlikler, organizerlar ve hesaplar için moderasyon kuyruğu.',
      openReports: 'Açık raporlar',
      critical: 'Kritik',
      resolved7d: 'Çözülen (7g)',
      avgResponse: 'Ort. yanıt',
      moderationQueue: 'Moderasyon kuyruğu',
      emptyOpen: 'Açık kuyrukta bir şey yok.',
      emptyResolved: 'Çözülen kuyrukta bir şey yok.',
      emptyDismissed: 'Reddedilen kuyrukta bir şey yok.',
      reportSingular: 'rapor',
      reportPlural: 'rapor',
      dismiss: 'Reddet',
      resolve: 'Çöz',
      reopen: 'Yeniden aç',
    },
    settings: {
      title: 'Ayarlar',
      subtitle: 'Moderasyon, ücretler ve destek için platform geneli yapılandırma.',
      discard: 'Geri al',
      saveChanges: 'Değişiklikleri kaydet',
      saved: 'Ayarlar kaydedildi.',
      general: 'Genel',
      platformName: 'Platform adı',
      supportEmail: 'Destek e-postası',
      supportEmailHint: 'Sorun bildiren katılımcılara gösterilir.',
      feesAndPayouts: 'Ücretler ve ödemeler',
      serviceFee: 'Hizmet ücreti (%)',
      serviceFeeHint: 'Ödemeden önce her ücretli biletten düşülür.',
      payoutDelay: 'Ödeme gecikmesi (gün)',
      payoutDelayHint: 'Etkinlik bittikten sonra fonların serbest bırakılacağı gün sayısı.',
      moderation: 'Moderasyon',
      autoApproveOrganizers: 'Organizer başvurularını otomatik onayla',
      autoApproveOrganizersDesc: 'Manuel incelemeyi atla ve yeni organizer profillerini hemen yayınla.',
      requireStudentId: 'Öğrenci biletleri için kimlik zorunlu',
      requireStudentIdDesc:
        'Organizerlar, Öğrenci biletiyle gelen katılımcıyı içeri almadan önce öğrenci kimliğini kontrol etmelidir.',
      holdPayouts: 'Raporlanan etkinlikler için ödemeleri beklet',
      holdPayoutsDesc: 'Açık bir rapor varken organizer ödemesini otomatik olarak dondur.',
      dangerZone: 'Tehlikeli bölge',
      maintenanceMode: 'Bakım modu',
      maintenanceModeDesc: 'Herkese açık siteyi kapat. Adminler bu konsola erişmeye devam eder.',
      purgeCancelled: 'İptal edilen etkinlikleri temizle',
      purgeCancelledDesc:
        '90 günden fazla önce iptal edilen etkinlikleri kalıcı olarak sil. Bu geri alınamaz.',
      purge: 'Temizle',
    },
  },
  en: {
    nav: {
      dashboard: 'Dashboard',
      users: 'Users',
      workers: 'Workers',
      events: 'Events',
      finance: 'Finance',
      reports: 'Reports',
      settings: 'Settings',
    },
    common: {
      search: 'Search',
      noResults: 'No results',
      logout: 'Log Out',
      helpCenter: 'Help Center',
      workspaceTitle: 'Admin Workspace',
      openMenu: 'Menu',
      close: 'Close',
      view: 'View',
      exportData: 'Export Data',
      exportCsv: 'Export CSV',
      viewAll: 'View All',
      details: 'Details',
      allStatuses: 'All statuses',
      allRoles: 'All roles',
      allTypes: 'All types',
      allCategories: 'All categories',
      userSingular: 'user',
      userPlural: 'users',
      workerSingular: 'worker',
      workerPlural: 'workers',
      eventSingular: 'event',
      eventPlural: 'events',
      via: 'via',
      temp: 'Temp',
      unavailable: ' — unavailable',
    },
    roles: {
      attendee: 'Attendee',
      organizer: 'Organizer',
      admin: 'Admin',
      all: 'All',
    },
    userStatus: {
      active: 'Active',
      pending: 'Pending',
      suspended: 'Suspended',
    },
    workerStatus: {
      active: 'Active',
      passive: 'Passive',
    },
    workerType: {
      staff: 'Staff',
      organizerProvided: 'Organizer-provided',
      organizerProvidedOption: 'Organizer-provided (temporary)',
    },
    eventStatus: {
      live: 'Live',
      full: 'Full',
      unlisted: 'Unlisted',
    },
    payoutStatus: {
      paid: 'Paid',
      processing: 'Processing',
      pending: 'Pending',
      onHold: 'On hold',
    },
    reportSeverity: {
      critical: 'Critical',
      high: 'High',
      normal: 'Normal',
    },
    reportState: {
      open: 'Open',
      resolved: 'Resolved',
      dismissed: 'Dismissed',
    },
    reportKind: {
      event: 'Event',
      user: 'User',
      organizer: 'Organizer',
    },
    panel: {
      title: 'Platform Overview',
      subtitle: 'Real-time metrics and administrative tasks.',
      totalUsers: 'Total Users',
      totalOrganizers: 'Total Organizers',
      activeEvents: 'Active Events',
      totalRevenue: 'Total Revenue',
      pendingApplications: 'Pending Applications',
      deny: 'Deny',
      review: 'Review',
      recentReports: 'Recent Reports',
      suspiciousActivity: 'Suspicious Event Activity',
      suspiciousDetail:
        '"Global Crypto Summit 2024" has received 15 spam reports in the last hour. Requires immediate review.',
      takeAction: 'Take Action',
      systemHealth: 'System Health',
      apiLatency: 'API Latency',
      apiLatencyValue: '45ms (Optimal)',
      databaseLoad: 'Database Load',
      storageCapacity: 'Storage Capacity',
      storageWarning: '85% (Warning)',
    },
    users: {
      title: 'Users',
      subtitle: 'Search, review, and moderate every account on the platform.',
      organizers: 'Organizers',
      pendingApproval: 'Pending Approval',
      suspended: 'Suspended',
      searchPlaceholder: 'Search name or email',
      empty: 'No users match those filters.',
      colUser: 'User',
      colRole: 'Role',
      colStatus: 'Status',
      colJoined: 'Joined',
      colEvents: 'Events',
      colActions: 'Actions',
      suspend: 'Suspend',
      restore: 'Restore',
    },
    workers: {
      title: 'Workers',
      subtitle: 'Assign check-in staff to events and manage account access.',
      activeWorkers: 'Active Workers',
      passive: 'Passive',
      organizerProvided: 'Organizer-provided',
      assignedToEvent: 'Assigned to an Event',
      addWorker: 'Add a worker',
      name: 'Name',
      namePlaceholder: 'Worker name',
      email: 'Email',
      emailPlaceholder: 'worker@example.com',
      accountType: 'Account type',
      assignToEvent: 'Assign to event',
      providedBy: 'Provided by (organizer)',
      providedByPlaceholder: 'Organizer / team name',
      temporaryHint:
        'This account will be marked temporary — remember to set it Passive once the event is over.',
      createAccount: 'Create Worker Account',
      searchPlaceholder: 'Search name or email',
      empty: 'No workers match those filters.',
      colWorker: 'Worker',
      colType: 'Type',
      colStatus: 'Status',
      colAssignedEvents: 'Assigned Events',
      colActions: 'Actions',
      unassigned: 'Unassigned',
      unassign: 'Unassign',
      chooseEvent: 'Choose event…',
      assignEvent: '+ Assign to event',
      calendar: 'Calendar',
      setPassive: 'Set Passive',
      reactivate: 'Reactivate',
      calendarTitle: "'s calendar",
    },
    events: {
      title: 'Events',
      subtitle: 'Moderate published events, capacity, and visibility.',
      publicView: 'Public view',
      totalEvents: 'Total Events',
      totalAttendees: 'Total Attendees',
      atCapacity: 'At Capacity',
      unlisted: 'Unlisted',
      searchPlaceholder: 'Search title or organizer',
      empty: 'No events match those filters.',
      colEvent: 'Event',
      colOrganizer: 'Organizer',
      colDate: 'Date',
      colCapacity: 'Capacity',
      colPrice: 'Price',
      colStatus: 'Status',
      colActions: 'Actions',
      relist: 'Relist',
      unlist: 'Unlist',
    },
    finance: {
      title: 'Finance',
      subtitle: 'Revenue, service fees, and organizer payouts.',
      releasePending: 'Release pending payouts',
      totalRevenue: 'Total Revenue',
      serviceFees: 'Service Fees',
      pendingPayouts: 'Pending Payouts',
      refunded: 'Refunded',
      payouts: 'Payouts',
      empty: 'No payouts with that status.',
      colOrganizer: 'Organizer',
      colAmount: 'Amount',
      colFee: 'Fee',
      colStatus: 'Status',
      colDate: 'Date',
      colActions: 'Actions',
      revenueByCategory: 'Revenue by category',
    },
    reports: {
      title: 'Reports',
      subtitle: 'Moderation queue for events, organizers, and accounts.',
      openReports: 'Open Reports',
      critical: 'Critical',
      resolved7d: 'Resolved (7d)',
      avgResponse: 'Avg. Response',
      moderationQueue: 'Moderation queue',
      emptyOpen: 'Nothing in the open queue.',
      emptyResolved: 'Nothing in the resolved queue.',
      emptyDismissed: 'Nothing in the dismissed queue.',
      reportSingular: 'report',
      reportPlural: 'reports',
      dismiss: 'Dismiss',
      resolve: 'Resolve',
      reopen: 'Reopen',
    },
    settings: {
      title: 'Settings',
      subtitle: 'Platform-wide configuration for moderation, fees, and support.',
      discard: 'Discard',
      saveChanges: 'Save changes',
      saved: 'Settings saved.',
      general: 'General',
      platformName: 'Platform name',
      supportEmail: 'Support email',
      supportEmailHint: 'Shown to attendees who report a problem.',
      feesAndPayouts: 'Fees and payouts',
      serviceFee: 'Service fee (%)',
      serviceFeeHint: 'Deducted from each paid ticket before payout.',
      payoutDelay: 'Payout delay (days)',
      payoutDelayHint: 'Days after an event ends before funds are released.',
      moderation: 'Moderation',
      autoApproveOrganizers: 'Auto-approve organizer applications',
      autoApproveOrganizersDesc: 'Skip manual review and publish new organizer profiles immediately.',
      requireStudentId: 'Require ID for student tickets',
      requireStudentIdDesc:
        'Organizers must check a student ID at the door before admitting a Student ticket.',
      holdPayouts: 'Hold payouts for reported events',
      holdPayoutsDesc: 'Freeze an organizer payout automatically while an open report exists.',
      dangerZone: 'Danger zone',
      maintenanceMode: 'Maintenance mode',
      maintenanceModeDesc: 'Take the public site offline. Admins keep access to this console.',
      purgeCancelled: 'Purge cancelled events',
      purgeCancelledDesc:
        'Permanently delete events cancelled more than 90 days ago. This cannot be undone.',
      purge: 'Purge',
    },
  },
} satisfies Record<Lang, Record<string, unknown>>

export type AdminMessages = (typeof adminMessages)['tr']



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



export const assistantMessages = {
  tr: {
    greeting: 'Merhaba! Günün nasıl geçiyor, ona göre etkinlik önereyim. Nasıl hissediyorsun?',
    title: 'Etkinlik asistanı',
    open: 'Asistanı aç',
    close: 'Asistanı kapat',
    startOver: 'Baştan başla',
    browseAll: 'Tüm etkinliklere göz at',
    budgetQuestion: 'Bilet fiyatı senin için önemli mi?',
    timingQuestion: 'Ne zaman müsaitsin?',
    mood: {
      energetic: 'Enerji dolu',
      calm: 'Sakin bir şey',
      learn: 'Öğrenmek istiyorum',
      social: 'İnsanlarla tanışmak istiyorum',
    },
    budget: {
      free: 'Sadece ücretsiz',
      any: 'Fiyat fark etmez',
    },
    timing: {
      week: 'Önümüzdeki hafta',
      month: 'Önümüzdeki ay',
      any: 'Ne zaman olursa',
    },
    moodReply: {
      energetic: 'Güzel — kalabalık ve biraz gürültülü bir şey bulalım.',
      calm: 'Anladım. Daha yavaş tempolu bir şey o zaman.',
      learn: 'Harika. Daha çok bilgiyle çıkacağın etkinliklere bakacağım.',
      social: 'Tamam — insanlarla tanışmaya uygun etkinlikler.',
    },
    suggestExact: 'Bence şunlara gidebilirsin:',
    suggestRelaxed: 'Üçüne de tam uyan yok; ruh haline en yakın olanlar:',
  },
  en: {
    greeting: 'Hi! Tell me how your day is going and I will suggest an event. How are you feeling?',
    title: 'Event assistant',
    open: 'Open event assistant',
    close: 'Close event assistant',
    startOver: 'Start over',
    browseAll: 'Browse all events',
    budgetQuestion: 'Does the ticket price matter?',
    timingQuestion: 'And when are you free?',
    mood: {
      energetic: 'Full of energy',
      calm: 'After something calm',
      learn: 'In the mood to learn',
      social: 'Want to meet people',
    },
    budget: {
      free: 'Free events only',
      any: 'Price is fine',
    },
    timing: {
      week: 'In the next week',
      month: 'In the next month',
      any: 'Whenever',
    },
    moodReply: {
      energetic: 'Good — let us find something with a crowd and a bit of noise.',
      calm: 'Noted. Something slower paced, then.',
      learn: 'Nice. I will look for events where you walk out knowing more.',
      social: 'Got it — events built around meeting people.',
    },
    suggestExact: 'Here is what I would go to:',
    suggestRelaxed: 'Nothing matched all three, so here are the closest ones by mood:',
  },
} as const

export type AssistantMessages = (typeof assistantMessages)[Lang]

export function getMoodChoices(t: AssistantMessages) {
  return (
    [
      { value: 'energetic' as Mood, label: t.mood.energetic, icon: 'bolt' },
      { value: 'calm' as Mood, label: t.mood.calm, icon: 'spa' },
      { value: 'learn' as Mood, label: t.mood.learn, icon: 'school' },
      { value: 'social' as Mood, label: t.mood.social, icon: 'diversity_3' },
    ] as const
  )
}

export function getBudgetChoices(t: AssistantMessages) {
  return (
    [
      { value: 'free' as Budget, label: t.budget.free, icon: 'sell' },
      { value: 'any' as Budget, label: t.budget.any, icon: 'payments' },
    ] as const
  )
}

export function getTimingChoices(t: AssistantMessages) {
  return (
    [
      { value: 'week' as Timing, label: t.timing.week, icon: 'today' },
      { value: 'month' as Timing, label: t.timing.month, icon: 'calendar_month' },
      { value: 'any' as Timing, label: t.timing.any, icon: 'all_inclusive' },
    ] as const
  )
}

export function moodReplyLocalized(mood: Mood, t: AssistantMessages) {
  return t.moodReply[mood]
}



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



/** Public app strings — MEET-6 global i18n */
export const appMessages = {
  tr: {
    nav: {
      events: 'Etkinlikler',
      profile: 'Profil',
      discover: 'Keşfet',
      searchEvents: 'Etkinlik ara',
      logIn: 'Giriş yap',
      signUp: 'Kayıt ol',
      logOut: 'Çıkış yap',
      adminPanel: 'Admin paneli',
      workerConsole: 'Worker konsolu',
      organizerDashboard: 'Organizer paneli',
      settings: 'Ayarlar',
      themeLight: 'Aydınlık mod',
      themeDark: 'Karanlık mod',
      account: 'Hesap',
      openMenu: 'Menüyü aç',
      closeMenu: 'Menüyü kapat',
      switchToTurkish: 'Türkçe',
      switchToEnglish: 'English',
    },
    footer: {
      tagline: 'Modern etkinlikleri keşfetmek ve düzenlemek için premium platform.',
      copyright: '© 2024 MeetPoint SaaS. Tüm hakları saklıdır.',
      product: 'Ürün',
      support: 'Destek',
      legal: 'Yasal',
      aboutUs: 'Hakkımızda',
      pricing: 'Fiyatlandırma',
      organizerFaq: 'Organizer SSS',
      helpCenter: 'Yardım merkezi',
      contact: 'İletişim',
      status: 'Durum',
      terms: 'Kullanım şartları',
      privacy: 'Gizlilik politikası',
    },
    landing: {
      badge: 'Unutulmaz anılar keşfet',
      title: 'Bir sonraki',
      titleHighlight: 'deneyimini keşfet.',
      subtitle:
        'Hatırlamaya değer etkinlikler bul. Teknoloji, müzik, sanat, atölye, iş dünyası ve daha fazlasını tek yerde keşfet.',
      searchPlaceholder: 'Etkinlik ara...',
      location: 'Konum',
      anyDate: 'Herhangi bir tarih',
      explore: 'Keşfet',
      popular: 'Popüler:',
      tech: 'Teknoloji',
      music: 'Müzik',
      workshop: 'Atölye',
      art: 'Sanat',
      featuredTitle: 'Evden çıkmaya değer etkinlikler.',
      featuredTitleLine1: 'Evden çıkmaya değer',
      featuredTitleHighlight: 'etkinlikler.',
      featuredSubtitle: 'Takvimine eklemeye değer birkaç deneyim. Belki favori etkinliğin burada.',
      exploreAll: 'Tüm etkinlikleri keşfet',
      surpriseTitle: 'Sırada ne yapacağını bilmiyor musun?',
      surpriseSubtitle: 'En iyi deneyimler bazen planlamadıklarımızdır.',
      surpriseCta: 'Bana bir şey göster',
      surpriseAgain: '✦ Tekrar',
      close: 'Kapat',
      featuredBadge: 'Öne çıkan deneyimler',
      featuredBottomLine: 'Bir sonraki deneyimin sandığından daha yakın olabilir.',
      surpriseMessages: [
        {
          title: 'En iyi deneyimler',
          highlight: 'çoğu zaman beklenmedik olur.',
          description: 'Hangi anın favori anınıza dönüşeceğini asla bilemezsiniz.',
        },
        {
          title: 'Belki bir sonraki',
          highlight: 'favori anınız burada başlar.',
          description: 'Bazen tek gereken, hiç denemediğiniz bir şeye evet demektir.',
        },
        {
          title: 'Hiç gitmediğiniz',
          highlight: 'bir yere gidin.',
          description: 'Yeni bir yer, yeni bir deneyim ve belki anlatmaya değer bir hikâye.',
        },
        {
          title: 'Bir sonraki maceranız',
          highlight: 'sandığınızdan daha yakın olabilir.',
          description: 'Her zaman bir şeyler oluyor. Tek yapmanız gereken keşfetmek.',
        },
        {
          title: 'Bugün planlamadığınız',
          highlight: 'bir şey yapın.',
          description: 'Beklenmedik anlar bazen en uzun hatırladıklarımızdır.',
        },
      ],
    },
    browse: {
      title: 'Etkinliklere göz at',
      subtitle: 'Konum, kategori ve tarihe göre filtrele.',
      exploreSubtitle:
        'Neler olup bittiğini keşfedin — kategori, tarih ve konuma göre filtreleyerek bir sonraki deneyiminizi bulun.',
      searchPlaceholder: 'Etkinlik adına göre ara...',
      location: 'Konum',
      filters: 'Filtreler',
      clearAll: 'Temizle',
      category: 'Kategori',
      price: 'Fiyat',
      date: 'Tarih',
      anyPrice: 'Herhangi',
      free: 'Ücretsiz',
      paid: 'Ücretli',
      anyDate: 'Herhangi bir tarih',
      next7: 'Önümüzdeki 7 gün',
      next30: 'Önümüzdeki 30 gün',
      popular: 'Popüler',
      soonest: 'En yakın',
      lowestPrice: 'En düşük fiyat',
      trending: 'Trend',
      allEvents: 'Tüm etkinlikler',
      eventsFound: 'etkinlik bulundu',
      sortBy: 'Sırala',
      noMatch: 'Filtrelere uygun etkinlik yok',
      noMatchHint: 'Filtreleri gevşet veya temizle.',
      popularRightNow: 'Şu an popüler',
      popularSubtitle: 'Bu hafta en çok rezerve edilen etkinlikler.',
      eventOne: 'etkinlik',
      eventMany: 'etkinlik',
      found: 'bulundu',
      clearAllFilters: 'Tüm filtreleri temizle',
    },
    auth: {
      backHome: 'Ana sayfaya dön',
      welcomeBack: 'TEKRAR HOŞ GELDİN',
      signInTitle: 'Hesabına giriş yap',
      signInSubtitle: 'Etkinliklerini ve biletlerini yönet.',
      emailOrUser: 'E-posta veya kullanıcı adı',
      password: 'Şifre',
      forgotPassword: 'Şifremi unuttum',
      login: 'Giriş yap',
      pleaseWait: 'Lütfen bekleyin…',
      or: 'veya',
      noAccount: 'Hesabın yok mu?',
      createAccount: 'Hesap oluştur',
      fillBoth: 'E-posta ve şifreyi doldur.',
      invalidCredentials: 'E-posta veya şifre hatalı.',
      workerInactive: 'Bu worker hesabı pasif.',
      showPassword: 'Şifreyi göster',
      hidePassword: 'Şifreyi gizle',
      loginTagline: 'Bir sonraki deneyimini bul.',
      loginHeroDesc:
        'İlgi alanlarına uygun etkinlikleri keşfet, yeni insanlarla tanış ve unutulmaz anılar biriktir.',
      getStarted: 'BAŞLA',
      signUpTitle: 'Hesabını oluştur',
      signUpSubtitle: 'Dakikalar içinde kayıt ol.',
      email: 'E-posta',
      passwordHint: 'En az 6 karakter',
      createAccountBtn: 'Hesap oluştur',
      registerOrganizer: 'Organizer olarak kayıt ol',
      hasAccount: 'Zaten hesabın var mı?',
      invalidEmail: 'Geçerli bir e-posta gir.',
      passwordShort: 'Şifre en az 6 karakter olmalı.',
      signUpTagline: 'Bir sonraki deneyimin burada başlıyor.',
      signUpHeroBadge: 'KATIL · KEŞFET · YAŞA',
      signUpHeroLine1: 'Bir sonraki',
      signUpHeroHighlight: 'deneyimin',
      signUpHeroLine2: 'burada başlıyor.',
      signUpHeroDesc:
        'Hesabını oluştur; sevdiğin etkinlikleri, toplulukları ve deneyimleri keşfet.',
      signUpSubtitleLong: 'MeetPoint\'e katıl, sana özel deneyimleri keşfetmeye başla.',
      mobileFooter: 'MeetPoint · Bir sonraki deneyimini keşfet',
      forgotTitle: 'Şifreni sıfırla',
      forgotSubtitle: 'E-postana sıfırlama linki gönderelim.',
      resetTitle: 'Yeni şifre belirle',
      resetSubtitle: 'Hesabın için güçlü bir şifre seç.',
      sendResetLink: 'Sıfırlama linki gönder',
      backToLogin: 'Girişe dön',
      enterEmail: 'E-posta adresini gir.',
      resetSent: 'Bu e-posta için hesap varsa sıfırlama linki gönderildi.',
      rateLimit: 'Çok fazla istek. Birkaç dakika sonra tekrar dene.',
      updatePassword: 'Şifreyi güncelle',
      passwordUpdated: 'Şifren güncellendi. Giriş yapabilirsin.',
      accountRecovery: 'HESAP KURTARMA',
      forgotPageTitle: 'Şifreni mi unuttun?',
      forgotPageSubtitle:
        'E-posta adresini gir, sana şifre sıfırlama linki gönderelim.',
      sending: 'Gönderiliyor…',
      accountSecurity: 'HESAP GÜVENLİĞİ',
      resetPageTitle: 'Yeni şifre oluştur',
      resetPageSubtitle:
        'MeetPoint hesabını güvence altına almak için yeni şifreni aşağıya gir.',
      newPassword: 'Yeni şifre',
      confirmPassword: 'Şifreyi onayla',
      fillAll: 'Tüm alanları doldur.',
      passwordsNoMatch: 'Şifreler eşleşmiyor.',
      updateError: 'Bir şeyler ters gitti. Lütfen tekrar dene.',
      updating: 'Güncelleniyor…',
      passwordUpdatedSuccess: 'Şifre başarıyla güncellendi!',
      authHeroDesc:
        'İlgi alanlarına uygun etkinlikleri keşfet, yeni insanlarla tanış ve her deneyimi unutulmaz kıl.',
    },
    categories: {
      Tech: 'Teknoloji',
      Workshop: 'Atölye',
      Music: 'Müzik',
      Business: 'İş',
      Art: 'Sanat',
      Sports: 'Spor',
    },
    highlights: {
      Tomorrow: 'Yarın',
    },
    event: {
      free: 'Ücretsiz',
      attending: 'katılımcı',
      joined: 'katıldı',
      spotLimit: 'kontenjan',
      spotOne: 'yer',
      spotMany: 'yer',
      left: 'kaldı',
      fullLabel: 'dolu',
      soldOut: 'Tükendi',
      capacityLimit: 'Bu etkinlik kontenjana ulaştı',
      percentFull: 'dolu',
      backToEvents: 'Etkinliklere dön',
      browseAll: 'Tüm etkinliklere göz at',
      notFound: 'Bu etkinlik mevcut değil',
      notFoundHint: 'Link güncel olmayabilir veya etkinlik kaldırılmış olabilir.',
      about: 'Hakkında',
      aboutTitle: 'Bu etkinlik hakkında',
      organizedBy: 'Düzenleyen',
      message: 'Mesaj',
      messageOrganizer: 'Organizatörden mesaj',
      location: 'Konum',
      locationTitle: 'Nerede gerçekleşiyor',
      getDirections: 'Yol tarifi al',
      admission: 'Giriş',
      perPerson: 'kişi başı',
      joinEvent: 'Bu etkinliğe katıl',
      eventFull: 'Etkinlik dolu',
      cancelHint: 'Etkinlik başlamadan istediğin zaman ücretsiz iptal.',
      followHint: 'Bir sonraki etkinlik için organizatörü takip et.',
      anyDate: 'Herhangi bir tarih',
      started: 'Bu etkinlik başladı',
      startsIn: 'Başlamasına',
      days: 'gün',
      hrs: 'sa',
      min: 'dk',
      sec: 'sn',
      startsInSr: 'Başlamasına {days} gün, {hours} saat, {minutes} dakika',
    },
    discover: {
      badge: 'MeetPoint Keşfet',
      tagline: 'Beklenmedik bir şey bul.',
      title: 'Yeni bir şey keşfet.',
      subtitle: 'MeetPoint seni şaşırtsın.',
      findEvent: 'Etkinlik bul',
      rolling: 'Zar atılıyor',
      finding: 'Senin için bir şey aranıyor…',
      yourDiscovery: 'Keşfin',
      viewEvent: 'Etkinliği gör',
      tryAnother: 'Başka dene',
      close: 'Keşfet penceresini kapat',
    },
    tickets: {
      notFound: 'Etkinlik bulunamadı',
      browseEvents: 'Etkinliklere göz at',
      backToEvent: 'Etkinliğe dön',
      step1: 'Adım 1 / 2',
      chooseTicket: 'Biletini seç',
      selectTitle: 'Biletini seç',
      selectSubtitle: 'Sana en uygun bileti seç.',
      continue: 'Devam et',
      freeEntry: 'Ücretsiz giriş',
      perTicket: 'bilet başına',
      popular: 'Popüler',
      availableTickets: 'Mevcut biletler',
      selectOne: 'Devam etmek için bir seçenek seç.',
      summary: 'Özet',
      selectedTicket: 'Seçtiğin bilet',
      ticket: 'Bilet',
      total: 'Toplam',
      tiers: {
        free: { name: 'Ücretsiz giriş', desc: 'Ana oturumlara erişim. Oturma sırayla.' },
        student: { name: 'Öğrenci', desc: 'Kapıda geçerli öğrenci kimliği ile yarı fiyat.' },
        vip: { name: 'VIP', desc: 'Ayrılmış oturma, öncelikli giriş ve sonrası ağ kurma saati.' },
        'vip-plus': { name: 'VIP+', desc: 'VIP\'nin tümü artı backstage, konuşmacı yemeği ve merch.' },
      },
    },
    payment: {
      backToEvent: 'Etkinliğe dön',
      backToTickets: 'Biletlere dön',
      step2: 'Adım 2 / 2',
      title: 'Ödeme bilgileri',
      paymentLabel: 'Ödeme',
      confirmSpot: 'Yerimi onayla',
      payAmount: 'Öde {amount}',
      processing: 'İşleniyor…',
      yourCard: 'Kartın',
      cardDetails: 'Kart bilgileri',
      paymentMethod: 'Ödeme yöntemi',
      enterCard: 'Kart bilgilerini gir',
      cardNumber: 'Kart numarası',
      cardholder: 'Kart sahibi',
      expires: 'Son kullanma',
      cvc: 'CVC',
      cvcHint: '3–4 hane',
      yourOrder: 'Siparişin',
      orderSummary: 'Sipariş özeti',
      ticketFor: 'bilet',
      ticketLine: '{tier} bileti',
      demoNote: 'Demo ödeme — karttan ücret alınmaz ve bilgiler saklanmaz.',
      confirmed: 'Rezervasyon onaylandı',
      going: 'Gidiyorsun!',
      confirmedDesc: '{tier} biletin {event} için onaylandı.',
      ticketTierFor: '{tier} bileti — {event}',
      confirmedReady: 'Etkinlik detayların hazır.',
      errors: {
        cardDigits: 'Kart numarasının 16 hanesini gir.',
        cardName: 'Kart üzerindeki adı gir.',
        expiryFormat: 'AA/YY biçimini kullan.',
        expiryMonth: 'Ay 01–12 arasında olmalı.',
        cvcDigits: 'CVC 3 veya 4 haneli olmalı.',
      },
      card: {
        eventPass: 'Etkinlik Kartı',
        cardholder: 'Kart sahibi',
        authorizedSignature: 'Yetkili imza',
        demoNote:
          'Bu kart yalnızca demo amaçlıdır. Gerçek ödeme bilgisi saklanmaz.',
        hoverHint: 'Arka yüzü görmek için kartın üzerine gel',
      },
    },
    profile: {
      loading: 'Profil yükleniyor…',
      title: 'Profilim',
      organizer: 'Organizer',
      attendee: 'Katılımcı',
      memberSince: 'Üyelik',
      myTickets: 'Biletlerim',
      browseEvents: 'Etkinliklere göz at',
      noTickets: 'Henüz etkinlik rezerve etmedin.',
      upcoming: 'Yaklaşan',
      attended: 'Katıldım',
      view: 'Görüntüle',
      standard: 'Standart',
      upcomingEvents: 'Yaklaşan etkinlikler',
      eventsAttended: 'Katıldığım etkinlikler',
      totalTickets: 'Toplam bilet',
      totalSpent: 'Toplam harcama',
      editProfile: 'Profili düzenle',
      fullName: 'Ad soyad',
      namePlaceholder: 'Adın',
      email: 'E-posta',
      save: 'Kaydet',
      saving: 'Kaydediliyor…',
      saveChanges: 'Değişiklikleri kaydet',
      saved: 'Profil güncellendi.',
      security: 'Güvenlik',
      securityHint: 'E-posta ile şifre sıfırlama linki gönder.',
      resetPassword: 'Şifreyi sıfırla',
      sending: 'Gönderiliyor…',
      resetSent: 'Şifre sıfırlama linki {email} adresine gönderildi.',
    },
    common: {
      loading: 'Yükleniyor…',
      notifications: 'Bildirimler',
      admin: 'Admin',
    },
    share: {
      share: 'Paylaş',
      copied: 'Link kopyalandı',
      copyError: 'Kopyalanamadı',
      copiedSr: 'Link panoya kopyalandı',
      copyErrorSr: 'Link kopyalanamadı',
      ariaShare: 'Paylaş: {title}',
    },
    intro: {
      tagline: 'Bir sonraki deneyimini keşfet',
      footer: 'Keşfet · Bağlan · Yaşa',
    },
    faq: {
      title: 'Organizer SSS',
      intro: 'Etkinlik düzenleme, biletler ve ödemeler hakkında sık sorulan sorular.',
      getStarted: 'Başla',
    },
    help: {
      title: 'Yardım merkezi',
      intro: 'Sorununuzu yazın, e-posta ile dönüş yapalım.',
      beforeWrite: 'Yazmadan önce',
      faqBlurb: 'Bilet, iade ve ödeme sorularının çoğu SSS\'te yanıtlı.',
      readFaq: 'SSS\'yi oku',
      responseTime: 'Yanıt süresi',
      responseBlurb: 'İş günü içinde yanıt veririz. Etkinliğin 24 saat içindeyse mesajda belirtin.',
      yourName: 'Adın',
      email: 'E-posta',
      topic: 'Konu',
      message: 'Mesaj',
      send: 'Mesaj gönder',
      sending: 'Gönderiliyor…',
      sent: 'Mesaj gönderildi',
      sentBlurb: 'En kısa sürede e-posta ile döneceğiz.',
      sendAnother: 'Başka mesaj gönder',
      sendError: 'Mesaj gönderilemedi. Biraz sonra tekrar dene.',
      setupError: 'Bu ortamda destek talepleri henüz yapılandırılmadı.',
      privacy: 'Yalnızca destek için kullanılır.',
      messagePlaceholder: 'Etkinlik adını ve rezervasyon referansınızı ekleyin.',
      topics: {
        booking: 'Bilet rezervasyonu',
        payments: 'Ödeme ve iade',
        organizing: 'Etkinlik düzenleme',
        account: 'Hesap',
        other: 'Diğer',
      },
    },
    onboarding: {
      homeAria: 'MeetPoint ana sayfa',
      badge: 'ORGANIZER HESABI',
      title: 'Organizer profilini tamamla',
      subtitle:
        'İlk etkinliğini oluşturmadan önce kuruluş bilgilerini tamamla.',
      accountSection: {
        title: 'Hesap bilgileri',
        desc: 'Etkinliklerini yönetmek için kullanacağın hesabı oluştur.',
      },
      orgSection: {
        title: 'Kuruluş bilgileri',
        desc: 'Etkinliklerinin arkasındaki kuruluş hakkında bilgi ver.',
      },
      billingSection: {
        title: 'Fatura bilgileri',
        desc: 'Faturalar için fatura detaylarını ekle.',
      },
      labels: {
        email: 'E-posta',
        password: 'Şifre',
        confirmPassword: 'Şifreyi onayla',
        organizationName: 'Kuruluş adı',
        phone: 'Telefon',
        address: 'Adres',
        logo: 'Kuruluş logosu',
        companyName: 'Şirket adı',
        taxNumber: 'Vergi numarası',
        taxOffice: 'Vergi dairesi',
        invoiceEmail: 'Fatura e-postası',
        billingAddress: 'Fatura adresi',
        required: '*',
      },
      placeholders: {
        email: 'info@gmail.com',
        organizationName: 'MeetPoint Events',
        phone: '(5XX) XXX XX XX',
        address: 'Kuruluş adresi',
        companyName: 'Şirket adı',
        taxNumber: 'Vergi numarası',
        taxOffice: 'Vergi dairesi',
        invoiceEmail: 'billing@company.com',
        billingAddress: 'Fatura adresi',
      },
      logo: {
        upload: 'Kuruluş logonu yükle',
        hint: 'PNG, JPG veya JPEG · En fazla 5 MB',
      },
      actions: {
        back: 'Geri',
        submit: 'Organizer hesabı oluştur',
        submitting: 'Hesap oluşturuluyor…',
      },
      footer: 'MeetPoint · Keşfet, bağlan ve deneyimler yarat.',
      errors: {
        emailRequired: 'E-posta gerekli.',
        emailAt: 'E-posta adresinde @ işareti olmalı.',
        emailInvalid: 'Geçerli bir e-posta adresi gir.',
        emailBeforeAt: '@ işaretinden önceki kısmı gir.',
        emailAfterAt: '@ işaretinden sonraki alan adını gir.',
        emailDomain: 'Geçerli bir alan adı gir, örn. gmail.com.',
        emailExtension: 'Geçerli bir uzantı gir, örn. .com veya .net.',
        passwordRequired: 'Şifre gerekli.',
        passwordShort: 'Şifre en az 6 karakter olmalı.',
        confirmRequired: 'Lütfen şifreni onayla.',
        passwordsNoMatch: 'Şifreler eşleşmiyor.',
        orgRequired: 'Kuruluş adını gir.',
        phoneRequired: 'Telefon numarası gerekli.',
        phoneDigitsOnly: 'Telefon numarası yalnızca rakam içerebilir.',
        phoneInvalid: 'Geçerli 10 haneli telefon numarası gir.',
        taxDigitsOnly: 'Vergi numarası yalnızca rakam içerebilir.',
        logoSize: 'Logo en fazla 5 MB olabilir.',
        logoType: 'Geçerli bir görsel dosyası yükle.',
      },
    },
    dev: {
      envNotice:
        'Supabase ortam değişkenleri tanımlı değil. Proje kökünde .env.local oluşturup VITE_SUPABASE_URL ve VITE_SUPABASE_ANON_KEY girin.',
    },
  },
  en: {
    nav: {
      events: 'Events',
      profile: 'Profile',
      discover: 'Discover',
      searchEvents: 'Search events',
      logIn: 'Log In',
      signUp: 'Sign Up',
      logOut: 'Log Out',
      adminPanel: 'Admin Panel',
      workerConsole: 'Worker Console',
      organizerDashboard: 'Organizer Dashboard',
      settings: 'Settings',
      themeLight: 'Light mode',
      themeDark: 'Dark mode',
      account: 'Account',
      openMenu: 'Open menu',
      closeMenu: 'Close menu',
      switchToTurkish: 'Türkçe',
      switchToEnglish: 'English',
    },
    footer: {
      tagline: 'The premium platform for discovering and organizing modern events.',
      copyright: '© 2024 MeetPoint SaaS. All rights reserved.',
      product: 'Product',
      support: 'Support',
      legal: 'Legal',
      aboutUs: 'About Us',
      pricing: 'Pricing',
      organizerFaq: 'Organizer FAQ',
      helpCenter: 'Help Center',
      contact: 'Contact',
      status: 'Status',
      terms: 'Terms of Service',
      privacy: 'Privacy Policy',
    },
    landing: {
      badge: 'Discover something worth remembering',
      title: 'Discover your',
      titleHighlight: 'next experience.',
      subtitle:
        'Find events worth remembering. Explore technology, music, art, workshops, business and more — all in one place.',
      searchPlaceholder: 'Search events...',
      location: 'Location',
      anyDate: 'Any date',
      explore: 'Explore',
      popular: 'Popular:',
      tech: 'Tech',
      music: 'Music',
      workshop: 'Workshop',
      art: 'Art',
      featuredTitle: 'Events worth leaving home for.',
      featuredTitleLine1: 'Events worth',
      featuredTitleHighlight: 'leaving home for.',
      featuredSubtitle:
        'A few experiences worth adding to your calendar. Maybe your next favorite event is already here.',
      exploreAll: 'Explore all events',
      surpriseTitle: "Don't know what to do next?",
      surpriseSubtitle: 'Sometimes the best experiences are the ones you did not plan for.',
      surpriseCta: 'Show me something',
      surpriseAgain: '✦ Again',
      close: 'Close',
      featuredBadge: 'Featured experiences',
      featuredBottomLine: 'Your next experience might be closer than you think.',
      surpriseMessages: [
        {
          title: 'The best experiences',
          highlight: 'are often unexpected.',
          description:
            'You never know which moment might become your next favorite memory.',
        },
        {
          title: 'Maybe your next',
          highlight: 'favorite memory starts here.',
          description:
            'Sometimes all it takes is saying yes to something you have never tried before.',
        },
        {
          title: 'Go somewhere',
          highlight: 'you have never been.',
          description:
            'A new place, a new experience, and maybe a story worth telling later.',
        },
        {
          title: 'Your next adventure',
          highlight: 'might be closer than you think.',
          description:
            'There is always something happening. You just have to discover it.',
        },
        {
          title: 'Do something',
          highlight: 'you did not plan today.',
          description:
            'The unexpected moments are sometimes the ones we remember the longest.',
        },
      ],
    },
    browse: {
      title: 'Browse Events',
      subtitle: 'Filter by location, category and date.',
      exploreSubtitle:
        "Explore what's happening — filter by category, date, and location to find your next experience.",
      searchPlaceholder: 'Search events by name...',
      location: 'Location',
      filters: 'Filters',
      clearAll: 'Clear all',
      category: 'Category',
      price: 'Price',
      date: 'Date',
      anyPrice: 'Any price',
      free: 'Free',
      paid: 'Paid',
      anyDate: 'Any date',
      next7: 'Next 7 days',
      next30: 'Next 30 days',
      popular: 'Most popular',
      soonest: 'Soonest',
      lowestPrice: 'Lowest price',
      trending: 'Trending',
      allEvents: 'All events',
      eventsFound: 'events found',
      sortBy: 'Sort by',
      noMatch: 'No events match your filters',
      noMatchHint: 'Try loosening or clearing filters.',
      popularRightNow: 'Popular right now',
      popularSubtitle: 'The events most people are booking this week.',
      eventOne: 'event',
      eventMany: 'events',
      found: 'found',
      clearAllFilters: 'Clear all filters',
    },
    auth: {
      backHome: 'Back to Home',
      welcomeBack: 'WELCOME BACK',
      signInTitle: 'Sign in to your account',
      signInSubtitle: 'Manage your events and tickets.',
      emailOrUser: 'Email or Username',
      password: 'Password',
      forgotPassword: 'Forgot password?',
      login: 'Login',
      pleaseWait: 'Please wait…',
      or: 'or',
      noAccount: "Don't have an account?",
      createAccount: 'Create an account',
      fillBoth: 'Please fill in both fields.',
      invalidCredentials: 'Invalid email or password.',
      workerInactive: 'This worker account is inactive.',
      showPassword: 'Show password',
      hidePassword: 'Hide password',
      loginTagline: 'Find your next experience.',
      loginHeroDesc:
        'Discover events that match your interests, connect with new people, and make every experience memorable.',
      getStarted: 'GET STARTED',
      signUpTitle: 'Create your account',
      signUpSubtitle: 'Sign up in minutes.',
      email: 'Email',
      passwordHint: 'At least 6 characters',
      createAccountBtn: 'Create Account',
      registerOrganizer: 'Register as Organizer',
      hasAccount: 'Already have an account?',
      invalidEmail: 'Enter a valid email.',
      passwordShort: 'Password must be at least 6 characters.',
      signUpTagline: 'Your next experience starts here.',
      signUpHeroBadge: 'JOIN · DISCOVER · EXPERIENCE',
      signUpHeroLine1: 'Your next',
      signUpHeroHighlight: 'experience',
      signUpHeroLine2: 'starts here.',
      signUpHeroDesc:
        'Create your account and discover events, communities, and experiences that match what you love.',
      signUpSubtitleLong: 'Join MeetPoint and start discovering experiences made for you.',
      mobileFooter: 'MeetPoint · Discover your next experience',
      forgotTitle: 'Reset your password',
      forgotSubtitle: 'We will email you a reset link.',
      resetTitle: 'Set a new password',
      resetSubtitle: 'Choose a strong password for your account.',
      sendResetLink: 'Send reset link',
      backToLogin: 'Back to Login',
      enterEmail: 'Please enter your email address.',
      resetSent: 'If an account exists for this email, a reset link has been sent.',
      rateLimit: 'Too many requests. Please wait a few minutes and try again.',
      updatePassword: 'Update password',
      passwordUpdated: 'Password updated. You can log in now.',
      accountRecovery: 'ACCOUNT RECOVERY',
      forgotPageTitle: 'Forgot your password?',
      forgotPageSubtitle:
        'Enter your email address and we will send you a link to reset your password.',
      sending: 'Sending…',
      accountSecurity: 'ACCOUNT SECURITY',
      resetPageTitle: 'Create a new password',
      resetPageSubtitle:
        'Enter your new password below to secure your MeetPoint account.',
      newPassword: 'New Password',
      confirmPassword: 'Confirm Password',
      fillAll: 'Please fill in all fields.',
      passwordsNoMatch: 'Passwords do not match.',
      updateError: 'Something went wrong. Please try again.',
      updating: 'Updating…',
      passwordUpdatedSuccess: 'Password updated successfully!',
      authHeroDesc:
        'Discover events that match your interests, connect with new people, and make every experience memorable.',
    },
    categories: {
      Tech: 'Tech',
      Workshop: 'Workshop',
      Music: 'Music',
      Business: 'Business',
      Art: 'Art',
      Sports: 'Sports',
    },
    highlights: {
      Tomorrow: 'Tomorrow',
    },
    event: {
      free: 'Free',
      attending: 'attending',
      joined: 'joined',
      spotLimit: 'spot limit',
      spotOne: 'spot',
      spotMany: 'spots',
      left: 'left',
      fullLabel: 'full',
      soldOut: 'Sold out',
      capacityLimit: 'This event has reached its limit',
      backToEvents: 'Back to events',
      browseAll: 'Browse all events',
      notFound: "This event doesn't exist",
      notFoundHint: 'The link may be out of date, or the event was removed by its organizer.',
      about: 'About',
      aboutTitle: 'About this event',
      organizedBy: 'Organized by',
      message: 'Message',
      messageOrganizer: 'Message from the organizer',
      location: 'Location',
      locationTitle: "Where it's happening",
      getDirections: 'Get directions',
      admission: 'Admission',
      perPerson: 'per person',
      joinEvent: 'Join this event',
      eventFull: 'Event full',
      cancelHint: 'Free cancellation any time before the event starts.',
      followHint: 'Follow the organizer to hear about the next one.',
      anyDate: 'Any date',
      started: 'This event has already started',
      startsIn: 'Starts in',
      days: 'days',
      hrs: 'hrs',
      min: 'min',
      sec: 'sec',
      startsInSr: 'Starts in {days} days, {hours} hours and {minutes} minutes',
    },
    discover: {
      badge: 'MeetPoint Discover',
      tagline: 'Find something unexpected.',
      title: 'Discover something new.',
      subtitle: 'Let MeetPoint surprise you.',
      findEvent: 'Find an Event',
      rolling: 'Rolling the dice',
      finding: 'Finding something for you...',
      yourDiscovery: 'Your discovery',
      viewEvent: 'View Event',
      tryAnother: 'Try another',
      close: 'Close discover',
    },
    tickets: {
      notFound: 'Event not found',
      browseEvents: 'Browse events',
      backToEvent: 'Back to event',
      step1: 'Step 1 of 2',
      chooseTicket: 'Choose your ticket',
      selectTitle: 'Select your ticket',
      selectSubtitle: 'Choose the ticket that works best for you.',
      continue: 'Continue',
      freeEntry: 'Free entry',
      perTicket: 'per ticket',
      popular: 'Popular',
      availableTickets: 'Available tickets',
      selectOne: 'Select one option to continue.',
      summary: 'Summary',
      selectedTicket: 'Your selected ticket',
      ticket: 'Ticket',
      total: 'Total',
      tiers: {
        free: { name: 'Free entry', desc: 'Access to the main sessions. Seating is first come, first served.' },
        student: { name: 'Student', desc: 'Half price with a valid student ID shown at the door.' },
        vip: { name: 'VIP', desc: 'Reserved seating, priority entry, and the networking hour afterwards.' },
        'vip-plus': { name: 'VIP+', desc: 'Everything in VIP plus backstage access, the speaker dinner, and merch.' },
      },
    },
    payment: {
      backToEvent: 'Back to event',
      backToTickets: 'Back to tickets',
      step2: 'Step 2 of 2',
      title: 'Payment information',
      paymentLabel: 'Payment',
      confirmSpot: 'Confirm my spot',
      payAmount: 'Pay {amount}',
      processing: 'Processing…',
      yourCard: 'Your card',
      cardDetails: 'Card details',
      paymentMethod: 'Payment method',
      enterCard: 'Enter your card details',
      cardNumber: 'Card number',
      cardholder: 'Cardholder name',
      expires: 'Expires',
      cvc: 'CVC',
      cvcHint: '3–4 digits',
      yourOrder: 'Your order',
      orderSummary: 'Order summary',
      ticketFor: 'ticket',
      ticketLine: '{tier} ticket',
      demoNote: 'Demo checkout — no card is charged and no payment information is stored.',
      confirmed: 'Booking confirmed',
      going: "You're going!",
      confirmedDesc: 'Your {tier} ticket for {event} is confirmed.',
      ticketTierFor: '{tier} ticket for {event}',
      confirmedReady: 'Your event details are ready.',
      errors: {
        cardDigits: 'Enter all 16 digits of your card.',
        cardName: 'Enter the name printed on the card.',
        expiryFormat: 'Use the MM/YY format.',
        expiryMonth: 'Month must be 01–12.',
        cvcDigits: 'CVC is 3 or 4 digits.',
      },
      card: {
        eventPass: 'Event Pass',
        cardholder: 'Cardholder',
        authorizedSignature: 'Authorized signature',
        demoNote:
          'This card is issued for demonstration purposes. No real payment information is stored.',
        hoverHint: 'Hover over the card to see the back',
      },
    },
    profile: {
      loading: 'Loading profile…',
      title: 'My profile',
      organizer: 'Organizer',
      attendee: 'Attendee',
      memberSince: 'Member since',
      myTickets: 'My Tickets',
      browseEvents: 'Browse Events',
      noTickets: "You haven't booked any events yet.",
      upcoming: 'Upcoming',
      attended: 'Attended',
      view: 'View',
      standard: 'Standard',
      upcomingEvents: 'Upcoming Events',
      eventsAttended: 'Events Attended',
      totalTickets: 'Total Tickets',
      totalSpent: 'Total Spent',
      editProfile: 'Edit Profile',
      fullName: 'Full name',
      namePlaceholder: 'Your name',
      email: 'Email',
      save: 'Save',
      saving: 'Saving…',
      saveChanges: 'Save Changes',
      saved: 'Profile updated.',
      security: 'Security',
      securityHint: 'Send yourself a password reset link by email.',
      resetPassword: 'Reset Password',
      sending: 'Sending…',
      resetSent: 'Password reset link sent to {email}.',
    },
    common: {
      loading: 'Loading…',
      notifications: 'Notifications',
      admin: 'Admin',
    },
    share: {
      share: 'Share',
      copied: 'Link copied',
      copyError: 'Could not copy',
      copiedSr: 'Link copied to clipboard',
      copyErrorSr: 'Could not copy the link',
      ariaShare: 'Share {title}',
    },
    intro: {
      tagline: 'Find your next experience',
      footer: 'Discover • Connect • Experience',
    },
    faq: {
      title: 'Organizer FAQ',
      intro: 'Common questions about hosting events, tickets, and payouts.',
      getStarted: 'Get started',
    },
    help: {
      title: 'Help Center',
      intro: 'Tell us what went wrong and we will get back to you by email.',
      beforeWrite: 'Before you write',
      faqBlurb: 'Most questions about tickets, refunds, and payouts are already answered in our FAQ.',
      readFaq: 'Read the FAQ',
      responseTime: 'Response time',
      responseBlurb:
        'We reply within one business day. If your event starts in the next 24 hours, mention it in your message.',
      yourName: 'Your name',
      email: 'Email address',
      topic: 'What is this about?',
      message: 'Message',
      send: 'Send message',
      sending: 'Sending…',
      sent: 'Message sent',
      sentBlurb: 'We will reply by email as soon as we can.',
      sendAnother: 'Send another message',
      sendError: 'We could not send your message. Please try again in a moment.',
      setupError: 'Support requests are not set up on this environment yet.',
      privacy: 'Used for support only.',
      messagePlaceholder: 'Include the event name and your booking reference if you have one.',
      topics: {
        booking: 'Booking a ticket',
        payments: 'Payments and refunds',
        organizing: 'Organizing an event',
        account: 'Account',
        other: 'Something else',
      },
    },
    onboarding: {
      homeAria: 'MeetPoint home',
      badge: 'ORGANIZER ACCOUNT',
      title: 'Complete Organizer Profile',
      subtitle:
        'Please complete your organization information before creating your first event.',
      accountSection: {
        title: 'Account Information',
        desc: 'Set up the account you will use to manage your events.',
      },
      orgSection: {
        title: 'Organization Information',
        desc: 'Tell us about the organization behind your events.',
      },
      billingSection: {
        title: 'Billing Information',
        desc: 'Add your billing details for invoices.',
      },
      labels: {
        email: 'Email',
        password: 'Password',
        confirmPassword: 'Confirm Password',
        organizationName: 'Organization Name',
        phone: 'Phone',
        address: 'Address',
        logo: 'Organization Logo',
        companyName: 'Company Name',
        taxNumber: 'Tax Number',
        taxOffice: 'Tax Office',
        invoiceEmail: 'Invoice Email',
        billingAddress: 'Billing Address',
        required: '*',
      },
      placeholders: {
        email: 'info@gmail.com',
        organizationName: 'MeetPoint Events',
        phone: '(5XX) XXX XX XX',
        address: 'Organization address',
        companyName: 'Company name',
        taxNumber: 'Tax number',
        taxOffice: 'Tax office',
        invoiceEmail: 'billing@company.com',
        billingAddress: 'Billing address',
      },
      logo: {
        upload: 'Upload your organization logo',
        hint: 'PNG, JPG or JPEG · Max 5 MB',
      },
      actions: {
        back: 'Back',
        submit: 'Create Organizer Account',
        submitting: 'Creating Account…',
      },
      footer: 'MeetPoint · Discover, connect and create experiences.',
      errors: {
        emailRequired: 'Email is required.',
        emailAt: 'Please include an @ symbol in your email address.',
        emailInvalid: 'Please enter a valid email address.',
        emailBeforeAt: 'Please enter the part before @.',
        emailAfterAt: 'Please enter the domain after @.',
        emailDomain: 'Please enter a valid email domain, such as gmail.com.',
        emailExtension:
          'Please enter a valid email extension, such as .com or .net.',
        passwordRequired: 'Password is required.',
        passwordShort: 'Password must be at least 6 characters.',
        confirmRequired: 'Please confirm your password.',
        passwordsNoMatch: 'Passwords do not match.',
        orgRequired: 'Please enter your organization name.',
        phoneRequired: 'Phone number is required.',
        phoneDigitsOnly: 'Phone number can contain numbers only.',
        phoneInvalid: 'Please enter a valid 10-digit phone number.',
        taxDigitsOnly: 'Tax number can contain numbers only.',
        logoSize: 'Logo size must be 5 MB or smaller.',
        logoType: 'Please upload a valid image file.',
      },
    },
    dev: {
      envNotice:
        'Supabase env vars are missing. Create .env.local with VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY.',
    },
  },
} as const

export type AppMessages = (typeof appMessages)[Lang]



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


export function localizeEvent(event: EventItem, lang: Lang): EventItem {
  if (lang === 'en') return event
  const tr = eventContentTr[event.id]
  if (!tr) return event
  return {
    ...event,
    ...tr,
    organizer: tr.organizer
      ? { ...event.organizer, ...tr.organizer }
      : event.organizer,
  }
}

export function categoryLabel(
  category: EventCategory,
  t: AppMessages,
): string {
  return t.categories[category] ?? category
}

export function highlightLabel(
  highlight: string | undefined,
  t: AppMessages,
): string | undefined {
  if (!highlight) return undefined
  const key = highlight as keyof typeof t.highlights
  return t.highlights[key] ?? highlight
}

export function formatPriceI18n(price: number, t: AppMessages): string {
  return price === 0 ? t.event.free : `$${price}`
}

export function formatAttending(count: number, t: AppMessages): string {
  return `${formatAttendees(count)} ${t.event.attending}`
}

export function formatJoined(count: number, t: AppMessages): string {
  return `${formatAttendees(count)} ${t.event.joined}`
}

export function formatJoinedOf(
  attendees: number,
  capacity: number,
  t: AppMessages,
): string {
  return `${attendees} / ${capacity} ${t.event.joined}`
}

export function formatSpotLimit(capacity: number, t: AppMessages): string {
  return `${capacity} ${t.event.spotLimit}`
}

export function formatSpotsLeft(spotsLeft: number, t: AppMessages): string {
  const word =
    spotsLeft === 1 ? t.event.spotOne : t.event.spotMany
  return `${spotsLeft} ${word} ${t.event.left}`
}

export function formatPercentFull(percent: number, t: AppMessages): string {
  return `${percent}% ${t.event.fullLabel}`
}



export const SETTINGS_KEY = 'meetpoint-mee6-settings'
export const THEME_CHANGE_EVENT = 'meetpoint-theme-change'

export type ThemeMode = 'light' | 'dark' | 'system'

export function loadThemeMode(): ThemeMode {
  try {
    const raw = localStorage.getItem(SETTINGS_KEY)
    if (!raw) return 'light'
    const parsed = JSON.parse(raw) as { theme?: ThemeMode }
    if (parsed.theme === 'light' || parsed.theme === 'dark' || parsed.theme === 'system') {
      return parsed.theme
    }
  } catch {
    /* ignore */
  }
  return 'light'
}

export function resolveDark(theme: ThemeMode): boolean {
  if (theme === 'dark') return true
  if (theme === 'light') return false
  return window.matchMedia('(prefers-color-scheme: dark)').matches
}

export function applyGlobalTheme(): boolean {
  const dark = resolveDark(loadThemeMode())
  document.documentElement.dataset.theme = dark ? 'dark' : 'light'
  return dark
}

export function notifyThemeChange(): void {
  applyGlobalTheme()
  window.dispatchEvent(new Event(THEME_CHANGE_EVENT))
}

/** Navbar toggle + organizer settings share the same storage. */
export function saveThemeMode(theme: ThemeMode): void {
  try {
    const raw = localStorage.getItem(SETTINGS_KEY)
    const parsed = raw ? (JSON.parse(raw) as Record<string, unknown>) : {}
    localStorage.setItem(SETTINGS_KEY, JSON.stringify({ ...parsed, theme }))
  } catch {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify({ theme }))
  }
  notifyThemeChange()
}




/** Applies organizer theme preference to the whole app (html[data-theme]). MEET-6 */
export function ThemeProvider({ children }: { children: ReactNode }) {
  useEffect(() => {
    const sync = () => {
      applyGlobalTheme()
    }

    sync()

    window.addEventListener(THEME_CHANGE_EVENT, sync)
    window.addEventListener('storage', sync)

    const mq = window.matchMedia('(prefers-color-scheme: dark)')
    mq.addEventListener('change', sync)

    return () => {
      window.removeEventListener(THEME_CHANGE_EVENT, sync)
      window.removeEventListener('storage', sync)
      mq.removeEventListener('change', sync)
    }
  }, [])

  return children
}


export const LANG_CHANGE_EVENT = 'meetpoint-lang-change'
export const LANG_STORAGE_KEY = 'meetpoint-lang'

/** Navbar toggle + organizer/user settings share the same storage as LanguageContext. */
export function loadLang(): Lang {
  try {
    const stored = localStorage.getItem(LANG_STORAGE_KEY)
    if (stored === 'en' || stored === 'tr') return stored

    const legacy = localStorage.getItem('meetpoint-mee6-lang')
    if (legacy === 'en') return 'en'

    const raw = localStorage.getItem(SETTINGS_KEY)
    if (raw) {
      const parsed = JSON.parse(raw) as { lang?: Lang }
      if (parsed.lang === 'en' || parsed.lang === 'tr') return parsed.lang
    }
  } catch {
    /* ignore */
  }
  return 'tr'
}

export function saveLang(lang: Lang): void {
  try {
    localStorage.setItem(LANG_STORAGE_KEY, lang)
    const raw = localStorage.getItem(SETTINGS_KEY)
    const parsed = raw ? (JSON.parse(raw) as Record<string, unknown>) : {}
    localStorage.setItem(SETTINGS_KEY, JSON.stringify({ ...parsed, lang }))
  } catch {
    localStorage.setItem(LANG_STORAGE_KEY, lang)
  }
  document.documentElement.lang = lang
  window.dispatchEvent(new Event(LANG_CHANGE_EVENT))
}

type LanguageContextValue = {
  lang: Lang
  setLang: (lang: Lang) => void
  app: AppMessages
  organizer: OrganizerMessages
  admin: AdminMessages
  worker: WorkerMessages
  assistant: AssistantMessages
  faq: FaqContent
  pages: PageContent
}

const LanguageContext = createContext<LanguageContextValue | null>(null)

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(loadLang)

  useEffect(() => {
    const sync = () => setLangState(loadLang())
    window.addEventListener(LANG_CHANGE_EVENT, sync)
    window.addEventListener('storage', sync)
    return () => {
      window.removeEventListener(LANG_CHANGE_EVENT, sync)
      window.removeEventListener('storage', sync)
    }
  }, [])

  const setLang = (next: Lang) => {
    setLangState(next)
    saveLang(next)
  }

  const value = useMemo<LanguageContextValue>(
    () => ({
      lang,
      setLang,
      app: appMessages[lang],
      organizer: organizerMessages[lang],
      admin: adminMessages[lang],
      worker: workerMessages[lang],
      assistant: assistantMessages[lang],
      faq: faqContent[lang],
      pages: pageContent[lang],
    }),
    [lang],
  )

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

export function useLanguage() {
  const ctx = useContext(LanguageContext)
  if (!ctx) throw new Error('useLanguage must be used within LanguageProvider')
  return ctx
}
