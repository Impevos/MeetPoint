# MeetPoint Design System & Theme Specification

---
name: MeetPoint Design System
colors:
  surface: '#f8f9ff'
  surface-dim: '#cbdbf5'
  surface-bright: '#f8f9ff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#eff4ff'
  surface-container: '#e5eeff'
  surface-container-high: '#dce9ff'
  surface-container-highest: '#d3e4fe'
  on-surface: '#0b1c30'
  on-surface-variant: '#464554'
  inverse-surface: '#213145'
  inverse-on-surface: '#eaf1ff'
  outline: '#767586'
  outline-variant: '#c7c4d7'
  surface-tint: '#494bd6'
  primary: '#4648d4'
  on-primary: '#ffffff'
  primary-container: '#6063ee'
  on-primary-container: '#fffbff'
  inverse-primary: '#c0c1ff'
  secondary: '#565e74'
  on-secondary: '#ffffff'
  secondary-container: '#dae2fd'
  on-secondary-container: '#5c647a'
  tertiary: '#904900'
  on-tertiary: '#ffffff'
  tertiary-container: '#b55d00'
  on-tertiary-container: '#fffbff'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  background: '#f8f9ff'
  on-background: '#0b1c30'
  surface-variant: '#d3e4fe'
typography:
  display:
    fontFamily: Geist, sans-serif
    fontSize: 48px
    fontWeight: '700'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Geist, sans-serif
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 40px
    letterSpacing: -0.01em
  headline-md:
    fontFamily: Geist, sans-serif
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
  body-lg:
    fontFamily: Inter, sans-serif
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Inter, sans-serif
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  body-sm:
    fontFamily: Inter, sans-serif
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  label-md:
    fontFamily: Geist, sans-serif
    fontSize: 14px
    fontWeight: '500'
    lineHeight: 20px
    letterSpacing: 0.01em
  label-sm:
    fontFamily: Geist, sans-serif
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 16px
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  unit: 4px
  container-max: 1280px
  gutter: 24px
  margin-mobile: 16px
  margin-desktop: 40px
  stack-xs: 4px
  stack-sm: 8px
  stack-md: 16px
  stack-lg: 24px
  stack-xl: 48px
---

## 1. Konsept ve Tasarım Odak Noktası
**MeetPoint** platformu; yüksek okunabilirlik, cömert negatif alan (whitespace) ve soğuk pastel lila dokunuşlu zemin tonları ile modern minimalist bir SaaS estetiğine sahiptir.

## 2. Renk Paleti (Color Palette)

### Ana Renkler (Primary & Accent)
- **Primary Electric Violet (`#4648d4`):** Ana aksiyonlar, butonlar, aktif navigasyon ve markalama.
- **Primary Container (`#6063ee`):** Hover durumları, kart vurguları ve ikincil buton zeminleri.
- **Inverse Primary (`#c0c1ff`):** Koyu tema vurguları ve açık renk etiketler.

### Yüzey ve Zemin Renkleri (Surfaces & Backgrounds)
- **Background / Surface (`#f8f9ff`):** Ana uygulama tuval arka planı (soğuk pastel lila dokunuşlu nötr beyaz).
- **Surface Container Lowest (`#ffffff`):** Kartlar, bilet panelleri ve modalların saf beyaz zeminleri.
- **Surface Container Low (`#eff4ff`):** Filtre kenar çubukları, arama barları ve form konteynerleri.
- **Surface Variant / Hover (`#d3e4fe`):** Hover efektleri ve ikincil rozet zeminleri.

### Metin ve Tipografi Tonları (Typography Colors)
- **On-Surface (`#0b1c30`):** Başlıklar ve ana metinler (Derin Lacivert / Slate).
- **On-Surface Variant (`#464554`):** Alt metinler, tarihler, konum bilgileri ve pasif etiketler.
- **Outline / Outline Variant (`#767586` / `#c7c4d7`):** Giriş alanları sınır çizgileri (1px border).

### Yardımcı ve Kategori Renkleri (Functional & Categories)
- **Tertiary Container (`#b55d00`):** Atölye / Tasarım etiketleri ve uyarı rozetleri.
- **Success (`#10b981` / `#065f46`):** "Satışta" durumu ve büyüme istatistikleri.
- **Error / Warning (`#ba1a1a` / `#ffdad6`):** İptal butonları, sistem raporları ve doluluk uyarıları.

## 3. Bileşen Standardı ve Düzen (Layout & Components)
- **Grid Sistemi:** Desktop için maksimum `1280px` genişlik, 24px oluk (gutter) mesafesi.
- **Kart Radyusu:** Kartlar için `16px` (`rounded-2xl`), girdi alanları için `8px` (`rounded-lg`), etiketler için tam yuvarlak (`rounded-full`).
- **Gölge Standartları:** Soft Glow (`0 1px 3px rgba(0,0,0,0.05)`) ve Modal Shadow (`0 10px 25px -5px rgba(0,0,0,0.08)`).