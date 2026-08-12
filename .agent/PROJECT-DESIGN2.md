# MeetPoint — Design System

> This document defines the visual language and UI principles for MeetPoint.
> Use these guidelines when creating new pages, components, or features to keep the product visually consistent.

---

## 1. Design Direction

MeetPoint uses a **modern, clean, friendly SaaS/event platform aesthetic**.

The interface should feel:

* Modern
* Premium but approachable
* Clean and spacious
* Slightly playful
* Professional
* Easy to scan
* Consistent across all pages

The overall visual language combines:

* Soft light backgrounds
* Violet as the primary accent
* Rounded cards and controls
* Subtle borders
* Soft shadows
* Large, confident headings
* Small uppercase labels
* Smooth micro-interactions
* Motion used for feedback rather than decoration

### General Rule

> New UI should look like it belongs to MeetPoint without needing to introduce a completely new visual style.

Avoid introducing random colors, excessive gradients, sharp corners, heavy shadows, or unrelated visual patterns.

---

# 2. Color System

MeetPoint primarily uses a **light UI** with violet as its main brand color.

### Primary

```text
Primary Violet
#7C3AED
```

Tailwind:

```tsx
bg-violet-600
text-violet-600
border-violet-600
```

Hover:

```tsx
hover:bg-violet-700
hover:text-violet-700
```

The primary color should be used for:

* Main CTAs
* Important links
* Active states
* Selected states
* Progress indicators
* Important icons
* Brand accents

Do not use the primary color for every element.

---

## 2.1 Backgrounds

Main page backgrounds should remain very light.

Preferred colors:

```text
White
#FFFFFF

Slate 50
#F8FAFC

Slate 100
#F1F5F9
```

Examples:

```tsx
bg-white
bg-slate-50
bg-slate-100
```

Use white for important cards and content surfaces.

Use very light gray/slate backgrounds to separate sections.

---

## 2.2 Text Colors

Primary text:

```tsx
text-slate-900
```

Secondary text:

```tsx
text-slate-500
```

Muted text:

```tsx
text-slate-400
```

Typical hierarchy:

```text
Heading        → slate-900
Body text      → slate-500
Supporting     → slate-400
Primary action → violet-600
```

Avoid using pure black (`#000000`) for normal UI text.

---

## 2.3 Status Colors

Use semantic colors consistently.

### Success

```text
green
```

For:

* Successful actions
* Confirmations
* Positive statuses

### Warning

```text
orange
```

For:

* Almost-full events
* Attention states
* Warnings

### Error

```text
red
```

For:

* Errors
* Full events
* Invalid input
* Destructive states

Keep status colors limited to their semantic purpose.

---

# 3. Typography

MeetPoint uses a strong hierarchy rather than excessive font variation.

## Headings

Large headings should be:

* Bold
* Tight
* High contrast
* Short where possible

Example:

```tsx
className="
  text-3xl
  font-bold
  tracking-tight
  text-slate-900
  md:text-5xl
"
```

For major page headings:

```tsx
text-3xl
md:text-5xl
font-bold
tracking-tight
```

---

## Section Headings

Recommended:

```tsx
text-2xl
md:text-3xl
font-bold
tracking-tight
text-slate-900
```

---

## Body Text

Recommended:

```tsx
text-sm
leading-6
text-slate-500
```

For larger descriptions:

```tsx
text-[15px]
leading-7
text-slate-500
```

The interface should prioritize readability over decorative typography.

---

## Small Labels

MeetPoint frequently uses small uppercase labels for section context.

Example:

```tsx
text-xs
font-bold
uppercase
tracking-[0.15em]
text-violet-600
```

These labels should be used sparingly.

Good examples:

```text
ABOUT
LOCATION
ADMISSION
ORGANIZED BY
```

Avoid using uppercase text for large amounts of content.

---

# 4. Spacing

The interface should feel spacious.

Avoid placing too many elements directly next to each other.

Common spacing values:

```text
gap-2   → 8px
gap-3   → 12px
gap-4   → 16px
gap-5   → 20px
gap-6   → 24px
gap-8   → 32px
gap-10  → 40px
```

For major sections:

```tsx
space-y-8
space-y-10
```

For page content:

```tsx
pt-6
pb-20
```

or equivalent project spacing tokens.

### Rule

Use larger spacing between sections than between elements inside a component.

---

# 5. Border Radius

MeetPoint uses rounded UI heavily.

Preferred values:

### Small controls

```tsx
rounded-lg
```

### Buttons / inputs

```tsx
rounded-xl
```

### Cards

```tsx
rounded-2xl
```

### Large feature cards / containers

```tsx
rounded-3xl
```

### Hero sections

```tsx
rounded-[28px]
```

Avoid mixing many unrelated radius values in the same component.

---

# 6. Cards

Cards should generally use:

```tsx
bg-white
border
border-slate-200
rounded-2xl
```

or:

```tsx
bg-white
border
border-slate-200
rounded-3xl
```

For elevated cards:

```tsx
shadow-sm
```

or a subtle custom shadow.

Example:

```tsx
className="
  rounded-3xl
  border
  border-slate-200
  bg-white
  shadow-sm
"
```

### Card Principles

Cards should not look heavy.

Prefer:

```text
Subtle border + soft shadow
```

instead of:

```text
Thick border + large dark shadow
```

---

# 7. Shadows

Use shadows to establish hierarchy.

Preferred:

```tsx
shadow-sm
```

For important elevated components:

```tsx
shadow-lg
```

For hero / floating UI:

```tsx
shadow-[0_15px_45px_rgba(15,23,42,0.08)]
```

For violet CTA hover:

```tsx
hover:shadow-lg
hover:shadow-violet-500/20
```

### Rule

Shadows should be soft and low-opacity.

Avoid extremely dark or large shadows.

---

# 8. Buttons

Buttons should feel interactive and slightly elevated.

## Primary Button

```tsx
className="
  h-12
  rounded-xl
  bg-violet-600
  px-5
  text-sm
  font-semibold
  text-white
  transition-all
  duration-300
  hover:bg-violet-700
  hover:-translate-y-0.5
  hover:shadow-lg
  hover:shadow-violet-500/20
"
```

For large CTAs:

```tsx
h-14
rounded-xl
```

---

## Secondary Button

Use:

```tsx
border
border-slate-200
bg-white
text-slate-700
```

Hover:

```tsx
hover:border-violet-300
hover:text-violet-600
hover:-translate-y-0.5
```

---

## Button Interaction

Buttons should generally have:

```tsx
transition-all
duration-300
```

Optional:

```tsx
hover:-translate-y-0.5
```

and:

```tsx
whileTap={{ scale: 0.98 }}
```

Do not over-animate every button.

---

# 9. Inputs

Inputs should be simple and clean.

Recommended:

```tsx
className="
  w-full
  h-12
  rounded-lg
  border
  border-slate-200
  bg-slate-50
  px-4
  text-slate-900
  outline-none
  transition
  focus:border-violet-600
  focus:ring-4
  focus:ring-violet-600/20
"
```

Input states should clearly communicate:

* Default
* Focus
* Error
* Disabled
* Filled

Avoid aggressive colors.

---

# 10. Navigation

The navigation should remain visually lightweight.

Preferred characteristics:

* Clean horizontal layout
* Plenty of spacing
* Clear active state
* Minimal borders
* Subtle hover effects
* Consistent brand positioning

Navigation links should use subtle transitions:

```tsx
transition-colors
duration-300
```

Active or important navigation elements can use:

```tsx
text-violet-600
```

Avoid making every navigation item look like a button.

---

# 11. Hero Sections

Hero sections can be more visually expressive than normal content.

Recommended structure:

```text
Large rounded container
        ↓
Large image / visual
        ↓
Soft dark overlay
        ↓
Category
        ↓
Large title
```

Example overlay:

```tsx
bg-gradient-to-t
from-black/75
via-black/20
to-black/5
```

Hero images should generally:

```tsx
object-cover
```

Use subtle entrance animation:

```tsx
initial={{ opacity: 0, y: 25 }}
animate={{ opacity: 1, y: 0 }}
```

---

# 12. Images

Images should not feel completely flat.

Preferred treatments:

* Rounded corners
* Object-cover
* Soft shadows
* Subtle scale on hover
* Overlay when text is placed over an image

Example:

```tsx
className="
  rounded-2xl
  object-cover
  transition-transform
  duration-500
  group-hover:scale-105
"
```

For important hero images, a subtle initial scale can create depth:

```tsx
initial={{ scale: 1.04 }}
animate={{ scale: 1 }}
```

Avoid excessive image effects that make content difficult to recognize.

---

# 13. Motion & Animation

MeetPoint uses **Motion / Framer Motion-style animations** through:

```tsx
import { motion } from 'motion/react'
```

Animation should make the interface feel alive without becoming distracting.

---

## Entrance Animation

Recommended:

```tsx
initial={{ opacity: 0, y: 20 }}
animate={{ opacity: 1, y: 0 }}
```

Typical duration:

```text
0.4s – 0.7s
```

---

## Hover Animation

Small movements are preferred:

```tsx
whileHover={{ y: -2 }}
```

or:

```tsx
whileHover={{ scale: 1.03 }}
```

---

## Button Press

```tsx
whileTap={{ scale: 0.98 }}
```

---

## Image Hover

```tsx
whileHover={{ scale: 1.04 }}
```

---

## Continuous Animation

Use continuous animations sparingly.

Example:

```tsx
animate={{ y: [0, -5, 0] }}
```

Good for:

* Decorative icons
* Floating elements
* Small visual indicators

Do not make the entire page constantly move.

---

# 14. Scroll Animations

Sections can reveal themselves when entering the viewport.

Recommended:

```tsx
initial={{
  opacity: 0,
  y: 20,
}}

whileInView={{
  opacity: 1,
  y: 0,
}}

viewport={{
  once: true,
  amount: 0.2,
}}

transition={{
  duration: 0.55,
}}
```

Use `once: true` for normal content sections.

---

# 15. Layout

MeetPoint uses a responsive layout system.

Typical page container:

```tsx
w-full
max-w-container-max
mx-auto
px-margin-mobile
md:px-margin-desktop
```

When project spacing tokens are unavailable, use:

```tsx
px-6
md:px-10
```

Main content should generally use:

```text
Mobile → 1 column
Desktop → 12-column grid when needed
```

Example:

```tsx
grid
grid-cols-1
lg:grid-cols-12
gap-8
```

For two-column layouts:

```text
Main content → 8 columns
Secondary content → 4 columns
```

---

# 16. Sticky Sidebars

For important actions such as ticket purchase or checkout summaries, desktop sidebars may use:

```tsx
lg:sticky
lg:top-24
```

Do not make every sidebar sticky.

Use sticky positioning only when it improves usability.

---

# 17. Icons

MeetPoint uses Material Symbols.

Example:

```tsx
<span className="material-symbols-outlined">
  calendar_month
</span>
```

Common icon sizing:

```tsx
text-[18px]
text-[20px]
text-[24px]
text-[28px]
```

Icons should visually support the text rather than replace important labels.

---

# 18. Micro-interactions

Small interactions should communicate state.

Examples:

### Link

```tsx
hover:text-violet-600
```

### Arrow

```tsx
group-hover:translate-x-1
```

### Back button

```tsx
group-hover:-translate-x-1
```

### Card

```tsx
hover:-translate-y-1
```

### Image

```tsx
group-hover:scale-105
```

These interactions should be subtle.

---

# 19. Empty / Error States

Empty states should feel intentional.

Recommended structure:

```text
Icon
↓
Short heading
↓
Short explanation
↓
Primary action
```

Example:

```tsx
rounded-3xl
bg-slate-100
text-slate-400
```

Error states should use:

```text
red
```

but not overwhelm the page.

---

# 20. Responsive Design

Every new component must work on:

* Mobile
* Tablet
* Desktop

Do not design desktop-only interfaces.

### Mobile

Prefer:

```text
1 column
Full-width buttons
Reduced padding
Smaller typography
Stacked content
```

### Desktop

Can use:

```text
Multi-column layouts
Sticky sidebars
Larger imagery
More horizontal spacing
```

Always check:

```text
320px+
768px+
1024px+
1280px+
```

---

# 21. Component Consistency

Before creating a new component, check whether an existing component can be reused.

Prefer:

```text
Existing Button
Existing Card
Existing Input
Existing Navigation
Existing Event Card
Existing Modal
```

instead of creating another visually similar component.

If a new component is necessary, follow the existing design tokens.

---

# 22. Design Tokens

The project already contains design-oriented Tailwind utility tokens such as:

```text
primary
on-primary
surface-lowest
surface-container-low
outline-variant
text-on-surface
text-on-surface-variant
font-headline-lg
font-headline-md
font-body-md
font-body-sm
font-label-md
```

When these tokens are available, **prefer them over introducing new arbitrary values**.

Example:

```tsx
bg-surface-lowest
text-on-surface
text-on-surface-variant
border-outline-variant
text-primary
bg-primary
```

Use the project's existing token system first.

---

# 23. Do / Don't

## Do

* Use violet as the primary accent.
* Use light backgrounds.
* Use rounded cards.
* Use subtle borders.
* Use soft shadows.
* Keep typography hierarchical.
* Give components breathing room.
* Add subtle hover states.
* Use Motion for meaningful interactions.
* Make everything responsive.
* Reuse existing components and tokens.
* Keep the interface visually calm.

## Don't

* Introduce random colors.
* Use multiple unrelated purple shades.
* Use excessive gradients.
* Use huge dark shadows.
* Use sharp corners everywhere.
* Animate everything.
* Create unnecessarily dense layouts.
* Use pure black for normal text.
* Create a new button style for every page.
* Mix different design systems.
* Make desktop-only components.
* Add decorative elements that reduce usability.

---

# 24. New Page Checklist

Before considering a new page complete, check:

### Visual

* [ ] Uses MeetPoint colors
* [ ] Uses existing typography hierarchy
* [ ] Uses consistent border radius
* [ ] Uses subtle borders/shadows
* [ ] Has enough whitespace
* [ ] Does not introduce unnecessary colors

### Interaction

* [ ] Buttons have hover states
* [ ] Important actions have clear feedback
* [ ] Links have hover states
* [ ] Animations are subtle
* [ ] Loading/error states are handled

### Responsive

* [ ] Mobile layout works
* [ ] Tablet layout works
* [ ] Desktop layout works
* [ ] Buttons remain usable
* [ ] Text does not overflow
* [ ] Images scale correctly

### Code

* [ ] Existing components were considered
* [ ] Existing design tokens are reused
* [ ] Existing icon system is reused
* [ ] No unnecessary duplicate styles
* [ ] No hardcoded values where project tokens exist

---

# 25. Golden Rule

When designing something new for MeetPoint, ask:

> **"Would a user think this was designed as part of the same product?"**

If the answer is yes, the design is probably consistent.

The goal is not for every page to look identical.

The goal is for every page to feel like **MeetPoint**.
