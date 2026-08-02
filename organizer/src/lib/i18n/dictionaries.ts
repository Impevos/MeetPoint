import type { SupportedUiLocale } from "@/lib/i18n/languages";

export type Dictionary = {
  // Nav / shell
  navOverview: string;
  navProfile: string;
  navEvents: string;
  navTickets: string;
  navCheckIn: string;
  settings: string;
  workspace: string;
  orgName: string;
  signOut: string;
  noOrganizationShort: string;
  shellTagline: string;
  navAriaMain: string;
  navAriaMobile: string;
  themeAria: string;
  themeToLight: string;
  themeToDark: string;
  placeholderEmail: string;
  placeholderPhone: string;
  placeholderUrl: string;
  placeholderOrgEmail: string;
  placeholderOrgPhone: string;
  metricModalSnapshot: string;
  metricModalRangeTotal: string;
  metricModalEmpty: string;
  landingLanguage: string;

  // Settings page
  settingsTitle: string;
  settingsDesc: string;
  language: string;
  languageDesc: string;
  languageSearch: string;
  appearance: string;
  appearanceDesc: string;
  themeLight: string;
  themeDark: string;
  themeSystem: string;
  themeSystemHint: string;
  notifications: string;
  notificationsDesc: string;
  emailNotifs: string;
  pushNotifs: string;
  marketingNotifs: string;
  security: string;
  securityDesc: string;
  changePassword: string;
  currentPassword: string;
  newPassword: string;
  confirmPassword: string;
  twoFactor: string;
  twoFactorDesc: string;
  regional: string;
  regionalDesc: string;
  timezone: string;
  dateFormat: string;
  privacy: string;
  privacyDesc: string;
  dangerZone: string;
  dangerZoneDesc: string;
  exportData: string;
  exportDataHint: string;
  deleteAccount: string;
  deleteAccountHint: string;
  deleteAccountNeedSupport: string;
  passwordMin: string;
  passwordMismatch: string;
  passwordWrong: string;
  passwordChanged: string;
  passwordUpdating: string;
  twoFactorComingSoon: string;
  exportReady: string;
  exportFailed: string;
  exportPending: string;
  save: string;
  saved: string;
  saving: string;
  update: string;
  updateProfile: string;
  discard: string;
  discarded: string;
  noChangesYet: string;

  // Overview
  overview: string;
  overviewEyebrow: string;
  overviewDesc: string;
  statActiveEvents: string;
  statThisMonth: string;
  statTicketsSold: string;
  statAllTimeSold: string;
  statAttendees: string;
  statCheckinRateEmpty: string;
  statTodayCheckins: string;
  statQrVerified: string;
  profileCardTitle: string;
  profileCardDesc: string;
  goToProfile: string;
  recentActivity: string;
  recentActivityDesc: string;
  noActivityTitle: string;
  noActivityDesc: string;
  metricModalClose: string;
  metricModalLast30Days: string;
  metricModalSeries: string;
  metricModalHint: string;
  metricOpenDetail: string;
  metricRangeLabel: string;
  metricRange7: string;
  metricRange30: string;
  metricRange90: string;
  metricRange180: string;
  metricRange365: string;
  metricRangeAll: string;
  metricRangeLoading: string;
  metricsLive: string;
  metricsDemo: string;
  metricsEmpty: string;
  metricsCheckinRate: string;
  createEventCta: string;

  // Events
  eventsTitle: string;
  eventsDesc: string;
  eventsEmpty: string;
  eventsCreate: string;
  eventTitle: string;
  eventStatus: string;
  eventStartsAt: string;
  eventEndsAt: string;
  eventSave: string;
  eventSaved: string;
  eventCreateFailed: string;
  eventStatusDraft: string;
  eventStatusPublished: string;
  eventStatusCancelled: string;
  eventStatusCompleted: string;
  eventsDemoHint: string;

  // Tickets
  ticketsTitle: string;
  ticketsDesc: string;
  ticketsEmpty: string;
  ticketsCreate: string;
  ticketBuyerEmail: string;
  ticketEvent: string;
  ticketCode: string;
  ticketSoldAt: string;
  ticketSave: string;
  ticketSaved: string;
  ticketCreateFailed: string;
  ticketsDemoHint: string;
  copyCode: string;
  codeCopied: string;

  // Check-in
  checkInTitle: string;
  checkInDesc: string;
  checkInCode: string;
  checkInSubmit: string;
  checkInSuccess: string;
  checkInFailed: string;
  checkInAlready: string;
  checkInNotFound: string;
  checkInDemoHint: string;

  // Activity
  activityEventCreated: string;
  activityTicketSold: string;
  activityCheckIn: string;

  // Landing
  landingEyebrow: string;
  landingDesc: string;
  landingCtaDashboard: string;
  landingCtaLogin: string;
  landingCtaRegister: string;
  landingCtaProfile: string;

  // Register
  registerTitle: string;
  registerDesc: string;
  registerSubmit: string;
  registerPending: string;
  registerFullName: string;
  registerOrgName: string;
  registerHaveAccount: string;
  registerSuccess: string;
  registerCheckEmail: string;
  registerUnexpected: string;
  loginNoAccount: string;

  // Profile
  profileTitle: string;
  profileDesc: string;
  profileEyebrow: string;
  profileLoadError: string;
  demoMode: string;
  demoModeDesc: string;
  unnamedUser: string;
  roleOwner: string;
  roleStaff: string;
  roleMember: string;
  tabPersonal: string;
  tabPersonalSub: string;
  tabOrganization: string;
  tabOrganizationSub: string;
  sectionsAria: string;
  personalTitle: string;
  personalDesc: string;
  profilePhoto: string;
  fullName: string;
  email: string;
  emailHint: string;
  phone: string;
  avatarUrl: string;
  placeholderName: string;
  organizationTitle: string;
  organizationDesc: string;
  orgOwnerOnly: string;
  orgLogo: string;
  orgNameLabel: string;
  logoUrl: string;
  orgEmail: string;
  orgPhone: string;
  noOrganization: string;
  unsavedChanges: string;
  unsavedLeave: string;
  profileAlt: string;
  logoAlt: string;
  uploadHint: string;
  uploadFormats: string;
  uploading: string;
  uploadUnexpected: string;
  errFileType: string;
  errFileSize: string;
  errFullNameMin: string;
  errFullNameMax: string;
  errEmail: string;
  errPhone: string;
  errUrl: string;
  errOrgNameMax: string;

  // Server action message keys
  msgFormInvalid: string;
  msgDemoSaved: string;
  msgSessionMissing: string;
  msgSessionMissingShort: string;
  msgEmailUpdateFailed: string;
  msgProfileUpdateFailed: string;
  msgOrgUpdateFailed: string;
  msgProfileUpdated: string;
  msgProfileUpdatedEmailConfirm: string;
  msgFileMissing: string;
  msgFileValidationFailed: string;
  msgUploadFailed: string;
  msgDemoUpload: string;
  msgLogoOwnerOnly: string;
  msgAvatarUpdated: string;
  msgLogoUpdated: string;
  msgNotificationsSaved: string;
  notificationsUpdate: string;
  notificationsSaving: string;
  notificationsLoadError: string;
  loginTitle: string;
  loginDesc: string;
  loginSubmit: string;
  loginPending: string;
  loginUnexpected: string;
  loginDemoHint: string;
  loginEmail: string;
  loginPassword: string;
};

const tr: Dictionary = {
  navOverview: "Genel bakış",
  navProfile: "Profil",
  navEvents: "Etkinlikler",
  navTickets: "Biletler",
  navCheckIn: "QR giriş",
  settings: "Ayarlar",
  workspace: "Workspace",
  orgName: "MeetPoint",
  signOut: "Çıkış yap",
  noOrganizationShort: "Organizasyon yok",
  shellTagline: "Enterprise Events",
  navAriaMain: "Ana menü",
  navAriaMobile: "Mobil menü",
  themeAria: "Tema",
  themeToLight: "Açık temaya geç",
  themeToDark: "Koyu temaya geç",
  placeholderEmail: "user@example.com",
  placeholderPhone: "Telefon numarası",
  placeholderUrl: "https://...",
  placeholderOrgEmail: "org@example.com",
  placeholderOrgPhone: "Telefon numarası",
  metricModalSnapshot: "Kart özeti",
  metricModalRangeTotal: "Seçili aralık toplamı",
  metricModalEmpty: "Bu aralıkta veri yok.",
  landingLanguage: "Dil",

  settingsTitle: "Ayarlar",
  settingsDesc:
    "Dil, görünüm, bildirim, güvenlik ve gizlilik tercihlerini yönet.",
  language: "Dil",
  languageDesc: "Uygulama dilini seç.",
  languageSearch: "Dil ara…",
  appearance: "Görünüm",
  appearanceDesc:
    "Açık veya koyu seçebilirsin. Cihaz ayarı: telefon/bilgisayarındaki temayı takip eder.",
  themeLight: "Açık",
  themeDark: "Koyu",
  themeSystem: "Cihaz ayarı",
  themeSystemHint: "Windows, macOS veya telefonundaki açık/koyu tercihine uyar.",
  notifications: "Bildirimler",
  notificationsDesc: "E-posta ve uygulama bildirim tercihleri.",
  emailNotifs: "E-posta bildirimleri",
  pushNotifs: "Anlık bildirimler",
  marketingNotifs: "Ürün ve kampanya e-postaları",
  security: "Güvenlik",
  securityDesc: "Şifre ve iki adımlı doğrulama.",
  changePassword: "Şifreyi güncelle",
  currentPassword: "Mevcut şifre",
  newPassword: "Yeni şifre",
  confirmPassword: "Yeni şifre (tekrar)",
  twoFactor: "İki adımlı doğrulama",
  twoFactorDesc: "Hesabına ekstra güvenlik katmanı ekle.",
  regional: "Bölge",
  regionalDesc:
    "IANA saat dilimleri (dünyadaki tüm resmi bölgeler) ve tarih formatı.",
  timezone: "Saat dilimi",
  dateFormat: "Tarih formatı",
  privacy: "Gizlilik",
  privacyDesc: "Veri dışa aktarma ve hesap silme.",
  dangerZone: "Tehlikeli bölge",
  dangerZoneDesc:
    "Bu işlemler geri alınamaz veya destek onayı gerektirir. Dikkatli ilerleyin.",
  exportData: "Verilerimi dışa aktar",
  exportDataHint: "Hesap ve organizasyon verilerini güvenli şekilde indir.",
  deleteAccount: "Hesabı sil",
  deleteAccountHint: "Kalıcı silme — destek onayı gerekir.",
  deleteAccountNeedSupport: "Hesap silme için destek ekibi onayı gerekir.",
  passwordMin: "Yeni şifre en az 8 karakter olmalı.",
  passwordMismatch: "Şifreler eşleşmiyor.",
  passwordWrong: "Mevcut şifre hatalı.",
  passwordChanged: "Şifre güncellendi.",
  passwordUpdating: "Şifre güncelleniyor...",
  twoFactorComingSoon:
    "Tercih kaydedilir; gerçek 2FA yakında e-posta/uygulama ile bağlanacak.",
  exportReady: "Veri dışa aktarma hazır.",
  exportFailed: "Dışa aktarma başarısız.",
  exportPending: "Dışa aktarılıyor...",
  save: "Kaydet",
  saved: "Kaydedildi",
  saving: "Kaydediliyor...",
  update: "Güncelle",
  updateProfile: "Profil bilgilerini güncelle",
  discard: "Geri al",
  discarded: "Değişiklikler geri alındı.",
  noChangesYet: "Bir alanı değiştir, sonra güncelle.",

  overview: "Genel bakış",
  overviewEyebrow: "MeetPoint Console",
  overviewDesc:
    "Etkinlik performansı, bilet geliri ve giriş doğrulamalarını tek kurumsal panelde izle.",
  statActiveEvents: "Aktif etkinlik",
  statThisMonth: "Bu ay",
  statTicketsSold: "Satılan bilet",
  statAllTimeSold: "Toplam satış",
  statAttendees: "Katılımcı",
  statCheckinRateEmpty: "Giriş oranı —",
  statTodayCheckins: "Bugün giriş",
  statQrVerified: "QR ile doğrulandı",
  profileCardTitle: "Profil",
  profileCardDesc: "Kişisel ve organizasyon bilgilerini yönet.",
  goToProfile: "Profile git",
  recentActivity: "Son aktiviteler",
  recentActivityDesc:
    "Bilet satışları, kayıtlar ve giriş işlemleri burada listelenir.",
  noActivityTitle: "Henüz aktivite yok",
  noActivityDesc:
    "Etkinlik, bilet veya giriş kaydı oluşunca burada listelenir.",
  metricModalClose: "Kapat",
  metricModalLast30Days: "Son 30 gün",
  metricModalSeries: "Günlük değer",
  metricModalHint: "İstediğin tarih aralığını seçerek geçmişe bakabilirsin.",
  metricOpenDetail: "Detayı aç",
  metricRangeLabel: "Tarih aralığı",
  metricRange7: "7 gün",
  metricRange30: "30 gün",
  metricRange90: "90 gün",
  metricRange180: "6 ay",
  metricRange365: "1 yıl",
  metricRangeAll: "Tümü",
  metricRangeLoading: "Grafik yükleniyor...",
  metricsLive: "Canlı organizasyon verisi",
  metricsDemo: "Demo verisi — Supabase bağlanınca canlı akar.",
  metricsEmpty: "Henüz kayıt yok.",
  metricsCheckinRate: "Giriş oranı",
  createEventCta: "Etkinlik oluştur",

  eventsTitle: "Etkinlikler",
  eventsDesc: "Organizasyon etkinliklerini oluştur ve yönet.",
  eventsEmpty: "Henüz etkinlik yok. İlk etkinliğini oluştur.",
  eventsCreate: "Yeni etkinlik",
  eventTitle: "Etkinlik adı",
  eventStatus: "Durum",
  eventStartsAt: "Başlangıç",
  eventEndsAt: "Bitiş",
  eventSave: "Etkinliği kaydet",
  eventSaved: "Etkinlik kaydedildi.",
  eventCreateFailed: "Etkinlik oluşturulamadı.",
  eventStatusDraft: "Taslak",
  eventStatusPublished: "Yayında",
  eventStatusCancelled: "İptal",
  eventStatusCompleted: "Tamamlandı",
  eventsDemoHint: "Demo modunda örnek etkinlikler gösterilir.",

  ticketsTitle: "Biletler",
  ticketsDesc: "Bilet satışı ve kodları buradan yönetilir.",
  ticketsEmpty: "Henüz bilet yok. Bir etkinlik seçip bilet ekle.",
  ticketsCreate: "Bilet ekle",
  ticketBuyerEmail: "Alıcı e-posta",
  ticketEvent: "Etkinlik",
  ticketCode: "Bilet kodu",
  ticketSoldAt: "Satış zamanı",
  ticketSave: "Bilet kaydet",
  ticketSaved: "Bilet oluşturuldu.",
  ticketCreateFailed: "Bilet oluşturulamadı.",
  ticketsDemoHint: "Demo modunda örnek biletler gösterilir.",
  copyCode: "Kodu kopyala",
  codeCopied: "Kod kopyalandı.",

  checkInTitle: "QR giriş",
  checkInDesc: "Bilet kodunu girerek veya tarayarak check-in yap.",
  checkInCode: "Bilet kodu (UUID)",
  checkInSubmit: "Giriş doğrula",
  checkInSuccess: "Giriş başarılı.",
  checkInFailed: "Giriş doğrulanamadı.",
  checkInAlready: "Bu bilet zaten giriş yapmış.",
  checkInNotFound: "Bilet bulunamadı.",
  checkInDemoHint:
    "Demo için kod: 00000000-0000-4000-8000-000000000101",

  activityEventCreated: "Etkinlik oluşturuldu",
  activityTicketSold: "Bilet satıldı",
  activityCheckIn: "QR giriş yapıldı",

  landingEyebrow: "Kurumsal etkinlik platformu",
  landingDesc:
    "Kurumsal etkinlik, bilet ve QR giriş yönetimini tek panelde — güven, netlik ve premium deneyim.",
  landingCtaDashboard: "Panele gir",
  landingCtaLogin: "Giriş yap",
  landingCtaRegister: "Kayıt ol",
  landingCtaProfile: "Profil",

  registerTitle: "Hesap oluştur",
  registerDesc: "Organizasyonunu kurup MeetPoint’e başla.",
  registerSubmit: "Kayıt ol",
  registerPending: "Kayıt yapılıyor...",
  registerFullName: "Ad soyad",
  registerOrgName: "Organizasyon adı",
  registerHaveAccount: "Zaten hesabın var mı?",
  registerSuccess: "Kayıt başarılı. Panele yönlendiriliyorsun.",
  registerCheckEmail: "Kayıt alındı. E-postanı doğrula.",
  registerUnexpected: "Kayıt sırasında beklenmeyen bir hata oluştu.",
  loginNoAccount: "Hesabın yok mu?",

  profileTitle: "Profil",
  profileDesc: "Kişisel bilgilerini ve organizasyon kimliğini yönet.",
  profileEyebrow: "Hesap",
  profileLoadError:
    "Profil yüklenemedi. Oturumunu kontrol edip sayfayı yenilemeyi dene.",
  demoMode: "Demo modu",
  demoModeDesc:
    "Supabase bağlandığında Storage ve RLS ile gerçek kayıt yapılır.",
  unnamedUser: "Kullanıcı",
  roleOwner: "Organizatör",
  roleStaff: "Görevli",
  roleMember: "Üye",
  tabPersonal: "Profil",
  tabPersonalSub: "Ad, e-posta, telefon ve fotoğraf",
  tabOrganization: "Organizasyon",
  tabOrganizationSub: "Kurum adı ve logo",
  sectionsAria: "Profil bölümleri",
  personalTitle: "Profil",
  personalDesc: "Ad, e-posta, telefon ve profil fotoğrafın.",
  profilePhoto: "Profil fotoğrafı",
  fullName: "Ad soyad",
  email: "E-posta",
  emailHint:
    "E-posta güncellenebilir. Canlı ortamda doğrulama bağlantısı gönderilebilir.",
  phone: "Telefon",
  avatarUrl: "Avatar URL",
  placeholderName: "Ad Soyad",
  organizationTitle: "Organizasyon",
  organizationDesc: "Kurum adı, logo ve iletişim bilgileri.",
  orgOwnerOnly: "Organizasyon bilgilerini yalnızca organizatör düzenleyebilir.",
  orgLogo: "Kurum logosu",
  orgNameLabel: "Kurum adı",
  logoUrl: "Logo URL",
  orgEmail: "Kurum e-posta",
  orgPhone: "Kurum telefon",
  noOrganization:
    "Henüz bir organizasyona bağlı değilsin. Onboarding sonrası kurum bilgileri burada görünür.",
  unsavedChanges: "Kaydedilmemiş değişiklikler var",
  unsavedLeave:
    "Kaydedilmemiş değişikliklerin var. Sayfadan çıkmak istiyor musun?",
  profileAlt: "Profil önizleme",
  logoAlt: "Logo önizleme",
  uploadHint: "Sürükle-bırak veya dosya seç",
  uploadFormats: "PNG, JPEG veya WebP · max 2MB",
  uploading: "Yükleniyor...",
  uploadUnexpected: "Dosya yüklenirken beklenmeyen bir hata oluştu.",
  errFileType: "Sadece PNG, JPEG veya WebP yükleyebilirsin.",
  errFileSize: "Dosya boyutu en fazla 2MB olabilir.",
  errFullNameMin: "Ad soyad en az 2 karakter olmalıdır.",
  errFullNameMax: "Ad soyad en fazla 80 karakter olabilir.",
  errEmail: "Geçerli bir e-posta adresi girin.",
  errPhone: "Geçerli bir telefon numarası girin.",
  errUrl: "Geçerli bir http(s) URL girin.",
  errOrgNameMax: "Organizasyon adı en fazla 120 karakter olabilir.",

  msgFormInvalid: "Lütfen formdaki hataları düzeltin.",
  msgDemoSaved: "Demo modunda kaydedildi.",
  msgSessionMissing: "Oturum bulunamadı. Tekrar giriş yapın.",
  msgSessionMissingShort: "Oturum bulunamadı.",
  msgEmailUpdateFailed: "E-posta güncellenemedi.",
  msgProfileUpdateFailed: "Profil güncellenemedi.",
  msgOrgUpdateFailed: "Profil kaydedildi, organizasyon güncellenemedi.",
  msgProfileUpdated: "Profil başarıyla güncellendi.",
  msgProfileUpdatedEmailConfirm:
    "Profil güncellendi. Yeni e-postayı gelen kutundan onaylayın.",
  msgFileMissing: "Yüklenecek dosya bulunamadı.",
  msgFileValidationFailed: "Dosya doğrulaması başarısız (PNG/JPEG/WebP, max 2MB).",
  msgUploadFailed: "Dosya yüklenemedi.",
  msgDemoUpload: "Demo modunda dosya sunucuya yüklenmedi; önizleme kullanılıyor.",
  msgLogoOwnerOnly: "Logo yüklemek için organizasyon sahibi olmalısın.",
  msgAvatarUpdated: "Profil fotoğrafı güncellendi.",
  msgLogoUpdated: "Logo güncellendi.",
  msgNotificationsSaved: "Bildirim tercihleri güncellendi.",
  notificationsUpdate: "Bildirimleri güncelle",
  notificationsSaving: "Bildirimler kaydediliyor...",
  notificationsLoadError: "Bildirim tercihleri yüklenemedi.",
  loginTitle: "Hesabına giriş yap",
  loginDesc: "Profilini görüntülemek için oturum açman gerekir.",
  loginSubmit: "Giriş yap",
  loginPending: "Giriş yapılıyor...",
  loginUnexpected: "Giriş sırasında beklenmeyen bir hata oluştu.",
  loginDemoHint: "Supabase yoksa demo profile gidebilirsin.",
  loginEmail: "E-posta",
  loginPassword: "Şifre",
};

const en: Dictionary = {
  navOverview: "Overview",
  navProfile: "Profile",
  navEvents: "Events",
  navTickets: "Tickets",
  navCheckIn: "QR check-in",
  settings: "Settings",
  workspace: "Workspace",
  orgName: "MeetPoint",
  signOut: "Sign out",
  noOrganizationShort: "No organization",
  shellTagline: "Enterprise Events",
  navAriaMain: "Main menu",
  navAriaMobile: "Mobile menu",
  themeAria: "Theme",
  themeToLight: "Switch to light theme",
  themeToDark: "Switch to dark theme",
  placeholderEmail: "user@example.com",
  placeholderPhone: "Phone number",
  placeholderUrl: "https://...",
  placeholderOrgEmail: "org@example.com",
  placeholderOrgPhone: "Phone number",
  metricModalSnapshot: "Card snapshot",
  metricModalRangeTotal: "Selected range total",
  metricModalEmpty: "No data in this range.",
  landingLanguage: "Language",

  settingsTitle: "Settings",
  settingsDesc:
    "Manage language, appearance, notifications, security and privacy.",
  language: "Language",
  languageDesc: "Choose the app language.",
  languageSearch: "Search language…",
  appearance: "Appearance",
  appearanceDesc:
    "Pick light or dark. Device setting follows your phone or computer theme.",
  themeLight: "Light",
  themeDark: "Dark",
  themeSystem: "Device setting",
  themeSystemHint:
    "Matches the light/dark preference of Windows, macOS, or your phone.",
  notifications: "Notifications",
  notificationsDesc: "Email and in-app notification preferences.",
  emailNotifs: "Email notifications",
  pushNotifs: "Push notifications",
  marketingNotifs: "Product and campaign emails",
  security: "Security",
  securityDesc: "Password and two-factor authentication.",
  changePassword: "Update password",
  currentPassword: "Current password",
  newPassword: "New password",
  confirmPassword: "Confirm new password",
  twoFactor: "Two-factor authentication",
  twoFactorDesc: "Add an extra layer of security to your account.",
  regional: "Regional",
  regionalDesc: "IANA time zones (all official world regions) and date format.",
  timezone: "Timezone",
  dateFormat: "Date format",
  privacy: "Privacy",
  privacyDesc: "Data export and account deletion.",
  dangerZone: "Danger zone",
  dangerZoneDesc:
    "These actions are irreversible or require support approval. Proceed carefully.",
  exportData: "Export my data",
  exportDataHint: "Download account and organization data securely.",
  deleteAccount: "Delete account",
  deleteAccountHint: "Permanent deletion — support approval required.",
  deleteAccountNeedSupport: "Account deletion requires support team approval.",
  passwordMin: "New password must be at least 8 characters.",
  passwordMismatch: "Passwords do not match.",
  passwordWrong: "Current password is incorrect.",
  passwordChanged: "Password updated.",
  passwordUpdating: "Updating password...",
  twoFactorComingSoon:
    "Preference is saved; real 2FA will connect via email/app soon.",
  exportReady: "Data export is ready.",
  exportFailed: "Export failed.",
  exportPending: "Exporting...",
  save: "Save",
  saved: "Saved",
  saving: "Saving...",
  update: "Update",
  updateProfile: "Update profile",
  discard: "Discard",
  discarded: "Changes discarded.",
  noChangesYet: "Edit a field, then update your profile.",

  overview: "Overview",
  overviewEyebrow: "MeetPoint Console",
  overviewDesc:
    "Track event performance, ticket revenue and check-ins in one enterprise console.",
  statActiveEvents: "Active events",
  statThisMonth: "This month",
  statTicketsSold: "Tickets sold",
  statAllTimeSold: "All-time sold",
  statAttendees: "Attendees",
  statCheckinRateEmpty: "Check-in rate —",
  statTodayCheckins: "Check-ins today",
  statQrVerified: "Verified via QR",
  profileCardTitle: "Profile",
  profileCardDesc: "Manage personal and organization details.",
  goToProfile: "Go to profile",
  recentActivity: "Recent activity",
  recentActivityDesc: "Ticket sales, registrations and check-ins appear here.",
  noActivityTitle: "No activity yet",
  noActivityDesc:
    "Sales and check-in records appear here once events and tickets exist.",
  metricModalClose: "Close",
  metricModalLast30Days: "Last 30 days",
  metricModalSeries: "Daily value",
  metricModalHint: "Pick a date range to explore historical values.",
  metricOpenDetail: "Open detail",
  metricRangeLabel: "Date range",
  metricRange7: "7 days",
  metricRange30: "30 days",
  metricRange90: "90 days",
  metricRange180: "6 months",
  metricRange365: "1 year",
  metricRangeAll: "All time",
  metricRangeLoading: "Loading chart...",
  metricsLive: "Live organization data",
  metricsDemo: "Demo data — connects live once Supabase is configured.",
  metricsEmpty: "No records yet.",
  metricsCheckinRate: "Check-in rate",
  createEventCta: "Create event",

  eventsTitle: "Events",
  eventsDesc: "Create and manage organization events.",
  eventsEmpty: "No events yet. Create your first event.",
  eventsCreate: "New event",
  eventTitle: "Event title",
  eventStatus: "Status",
  eventStartsAt: "Starts at",
  eventEndsAt: "Ends at",
  eventSave: "Save event",
  eventSaved: "Event saved.",
  eventCreateFailed: "Could not create event.",
  eventStatusDraft: "Draft",
  eventStatusPublished: "Published",
  eventStatusCancelled: "Cancelled",
  eventStatusCompleted: "Completed",
  eventsDemoHint: "Demo mode shows sample events.",

  ticketsTitle: "Tickets",
  ticketsDesc: "Manage ticket sales and codes here.",
  ticketsEmpty: "No tickets yet. Pick an event and add a ticket.",
  ticketsCreate: "Add ticket",
  ticketBuyerEmail: "Buyer email",
  ticketEvent: "Event",
  ticketCode: "Ticket code",
  ticketSoldAt: "Sold at",
  ticketSave: "Save ticket",
  ticketSaved: "Ticket created.",
  ticketCreateFailed: "Could not create ticket.",
  ticketsDemoHint: "Demo mode shows sample tickets.",
  copyCode: "Copy code",
  codeCopied: "Code copied.",

  checkInTitle: "QR check-in",
  checkInDesc: "Enter or scan a ticket code to check in.",
  checkInCode: "Ticket code (UUID)",
  checkInSubmit: "Verify check-in",
  checkInSuccess: "Check-in successful.",
  checkInFailed: "Could not verify check-in.",
  checkInAlready: "This ticket was already checked in.",
  checkInNotFound: "Ticket not found.",
  checkInDemoHint: "Demo code: 00000000-0000-4000-8000-000000000101",

  activityEventCreated: "Event created",
  activityTicketSold: "Ticket sold",
  activityCheckIn: "QR check-in",

  landingEyebrow: "Enterprise event platform",
  landingDesc:
    "Manage corporate events, tickets and QR check-ins in one console — secure, clear, premium.",
  landingCtaDashboard: "Open console",
  landingCtaLogin: "Sign in",
  landingCtaRegister: "Register",
  landingCtaProfile: "Profile",

  registerTitle: "Create an account",
  registerDesc: "Set up your organization and start with MeetPoint.",
  registerSubmit: "Register",
  registerPending: "Creating account...",
  registerFullName: "Full name",
  registerOrgName: "Organization name",
  registerHaveAccount: "Already have an account?",
  registerSuccess: "Registration successful. Redirecting to the console.",
  registerCheckEmail: "Registration received. Please verify your email.",
  registerUnexpected: "An unexpected error occurred while registering.",
  loginNoAccount: "Don't have an account?",

  profileTitle: "Profile",
  profileDesc: "Manage personal details and organization identity.",
  profileEyebrow: "Account",
  profileLoadError:
    "Could not load profile. Check your session and refresh the page.",
  demoMode: "Demo mode",
  demoModeDesc:
    "With Supabase connected, Storage and RLS handle real persistence.",
  unnamedUser: "User",
  roleOwner: "Organizer",
  roleStaff: "Staff",
  roleMember: "Member",
  tabPersonal: "Profile",
  tabPersonalSub: "Name, email, phone and photo",
  tabOrganization: "Organization",
  tabOrganizationSub: "Company name and logo",
  sectionsAria: "Profile sections",
  personalTitle: "Profile",
  personalDesc: "Your name, email, phone and profile photo.",
  profilePhoto: "Profile photo",
  fullName: "Full name",
  email: "Email",
  emailHint:
    "Email can be updated. In live mode a confirmation link may be sent.",
  phone: "Phone",
  avatarUrl: "Avatar URL",
  placeholderName: "Full name",
  organizationTitle: "Organization",
  organizationDesc: "Company name, logo and contact details.",
  orgOwnerOnly: "Only the organizer can edit organization details.",
  orgLogo: "Organization logo",
  orgNameLabel: "Organization name",
  logoUrl: "Logo URL",
  orgEmail: "Organization email",
  orgPhone: "Organization phone",
  noOrganization:
    "You are not linked to an organization yet. Company details appear after onboarding.",
  unsavedChanges: "You have unsaved changes",
  unsavedLeave: "You have unsaved changes. Leave this page?",
  profileAlt: "Profile preview",
  logoAlt: "Logo preview",
  uploadHint: "Drag and drop or choose a file",
  uploadFormats: "PNG, JPEG or WebP · max 2MB",
  uploading: "Uploading...",
  uploadUnexpected: "An unexpected error occurred while uploading.",
  errFileType: "Only PNG, JPEG or WebP files are allowed.",
  errFileSize: "File size must be 2MB or less.",
  errFullNameMin: "Full name must be at least 2 characters.",
  errFullNameMax: "Full name must be at most 80 characters.",
  errEmail: "Enter a valid email address.",
  errPhone: "Enter a valid phone number.",
  errUrl: "Enter a valid http(s) URL.",
  errOrgNameMax: "Organization name must be at most 120 characters.",

  msgFormInvalid: "Please fix the errors in the form.",
  msgDemoSaved: "Saved in demo mode.",
  msgSessionMissing: "Session not found. Please sign in again.",
  msgSessionMissingShort: "Session not found.",
  msgEmailUpdateFailed: "Could not update email.",
  msgProfileUpdateFailed: "Could not update profile.",
  msgOrgUpdateFailed: "Profile saved, but organization could not be updated.",
  msgProfileUpdated: "Profile updated successfully.",
  msgProfileUpdatedEmailConfirm:
    "Profile updated. Confirm the new email from your inbox.",
  msgFileMissing: "No file found to upload.",
  msgFileValidationFailed:
    "File validation failed (PNG/JPEG/WebP, max 2MB).",
  msgUploadFailed: "Could not upload file.",
  msgDemoUpload: "In demo mode the file is not uploaded; preview is used.",
  msgLogoOwnerOnly: "You must be the organization owner to upload a logo.",
  msgAvatarUpdated: "Profile photo updated.",
  msgLogoUpdated: "Logo updated.",
  msgNotificationsSaved: "Notification preferences updated.",
  notificationsUpdate: "Update notifications",
  notificationsSaving: "Saving notifications...",
  notificationsLoadError: "Could not load notification preferences.",
  loginTitle: "Sign in to your account",
  loginDesc: "You need to sign in to view your profile.",
  loginSubmit: "Sign in",
  loginPending: "Signing in...",
  loginUnexpected: "An unexpected error occurred while signing in.",
  loginDemoHint: "Without Supabase you can open the demo profile.",
  loginEmail: "Email",
  loginPassword: "Password",
};

const partial: Record<string, Partial<Dictionary>> = {
  de: {
    navOverview: "Übersicht",
    navProfile: "Profil",
    settings: "Einstellungen",
    settingsTitle: "Einstellungen",
    language: "Sprache",
    appearance: "Erscheinungsbild",
    save: "Speichern",
    saved: "Gespeichert",
    profileTitle: "Profil",
    overview: "Übersicht",
    fullName: "Vollständiger Name",
    email: "E-Mail",
    phone: "Telefon",
  },
  fr: {
    navOverview: "Aperçu",
    navProfile: "Profil",
    settings: "Paramètres",
    settingsTitle: "Paramètres",
    language: "Langue",
    appearance: "Apparence",
    save: "Enregistrer",
    saved: "Enregistré",
    profileTitle: "Profil",
    overview: "Aperçu",
    fullName: "Nom complet",
    email: "E-mail",
    phone: "Téléphone",
  },
  es: {
    navOverview: "Resumen",
    navProfile: "Perfil",
    settings: "Ajustes",
    settingsTitle: "Ajustes",
    language: "Idioma",
    appearance: "Apariencia",
    save: "Guardar",
    saved: "Guardado",
    profileTitle: "Perfil",
    overview: "Resumen",
    fullName: "Nombre completo",
    email: "Correo",
    phone: "Teléfono",
  },
  ar: {
    navOverview: "نظرة عامة",
    navProfile: "الملف الشخصي",
    settings: "الإعدادات",
    settingsTitle: "الإعدادات",
    language: "اللغة",
    appearance: "المظهر",
    save: "حفظ",
    saved: "تم الحفظ",
    profileTitle: "الملف الشخصي",
    overview: "نظرة عامة",
    fullName: "الاسم الكامل",
    email: "البريد الإلكتروني",
    phone: "الهاتف",
  },
};

export function getDictionary(locale: SupportedUiLocale): Dictionary {
  return locale === "en" ? en : tr;
}

export function translateMessage(
  t: Dictionary,
  message: string | undefined,
): string {
  if (!message) return "";
  if (message in t) return t[message as keyof Dictionary];
  return message;
}

/** @deprecated use translateMessage */
export function translateError(
  t: Dictionary,
  message: string | undefined,
): string | undefined {
  if (!message) return undefined;
  return translateMessage(t, message);
}
