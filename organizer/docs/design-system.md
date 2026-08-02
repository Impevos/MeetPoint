# MeetPoint Design System

Modern minimalist SaaS — cool pastel lilac surfaces, Electric Violet primary, generous whitespace.

## Concept

High readability, soft surface containers (`#f8f9ff` → `#d3e4fe`), and clear hierarchy. Cards sit on pure white (`surface-container-lowest`).

## Color

| Role | Token | HEX |
|------|-------|-----|
| Background / Surface | `--background` | `#f8f9ff` |
| On surface | `--foreground` | `#0b1c30` |
| On surface variant | `--muted-foreground` | `#464554` |
| Primary | `--primary` | `#4648d4` |
| Primary container | `--primary-container` | `#6063ee` |
| Inverse primary | `--primary-bright` | `#c0c1ff` |
| Outline | `--outline` / `--border` | `#767586` / `#c7c4d7` |
| Tertiary (workshop) | `--tertiary-container` | `#b55d00` |
| Success | `--success` | `#10b981` |
| Error | `--destructive` | `#ba1a1a` |

Tokens live in `src/app/globals.css`.

## Typography

- **Geist** — display, headlines, labels (`font-display`)
- **Inter** — body (`font-sans`)
- Utilities: `.text-display`, `.text-headline-lg`, `.text-headline-md`, `.text-body-lg|md|sm`, `.text-label-md|sm`

## Layout

- Container max: **1280px** (`.ds-container`)
- Gutter: 24px · Mobile margin: 16px · Desktop margin: 40px
- Cards: **16px** radius (`rounded-2xl`) · Inputs: **8px** (`rounded-lg`) · Badges: `rounded-full`

## Shadows

- Soft glow: `shadow-soft` → `0 1px 3px rgba(0,0,0,0.05)`
- Modal: `shadow-modal` / `shadow-lift` → `0 10px 25px -5px rgba(0,0,0,0.08)`

## Motion

- Ease: `cubic-bezier(0.16, 1, 0.3, 1)`
- Utilities: `.transition-premium`, `.btn-corporate`, `.hover-lift`, `.page-enter`
- Respects `prefers-reduced-motion`

## Omnichannel HEX

See [`brand-tokens.md`](./brand-tokens.md)
