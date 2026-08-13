import type { ReactNode } from 'react'
import Footer from './Footer'
import TopNavBar from './TopNavBar'

type PageShellProps = {
  children: ReactNode
  /** Dar metin sayfaları (sözleşme, gizlilik) için daraltılabilir */
  width?: 'default' | 'narrow'
}

/**
 * İçerik sayfalarının ortak iskeleti.
 *
 * Kök elemanın flex sütun olması ve `main`'in `flex-1` alması önemli:
 * `Footer` kendi içinde `mt-auto` kullanıyor, bu da yalnızca flex bir kapsayıcı
 * içinde işe yarıyor. Sabit yükseklik (`min-h-[calc(100vh-...)]`) verildiğinde
 * uzun ekranlarda içerikle footer arasında boşluk kalıp gereksiz kaydırma
 * çubuğu çıkıyor.
 */
export function PageShell({ children, width = 'default' }: PageShellProps) {
  return (
    <div className="flex min-h-screen flex-col bg-slate-50">
      <TopNavBar />

      <main className="flex-1">
        <div
          className={`
            mx-auto
            w-full
            px-6
            py-14
            md:px-8
            md:py-20
            ${width === 'narrow' ? 'max-w-3xl' : 'max-w-6xl'}
          `}
        >
          {children}
        </div>
      </main>

      <Footer />
    </div>
  )
}

type PageHeaderProps = {
  eyebrow: string
  title: ReactNode
  intro?: ReactNode
  align?: 'left' | 'center'
}

export function PageHeader({
  eyebrow,
  title,
  intro,
  align = 'left',
}: PageHeaderProps) {
  return (
    <div className={align === 'center' ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'}>
      <span className="text-xs font-bold uppercase tracking-[0.15em] text-violet-600">
        {eyebrow}
      </span>

      <h1 className="mt-3 text-4xl font-bold tracking-tight text-slate-900 md:text-5xl">
        {title}
      </h1>

      {intro && (
        <p
          className={`
            mt-6
            text-base
            leading-7
            text-slate-500
            ${align === 'center' ? 'mx-auto max-w-2xl' : 'max-w-2xl'}
          `}
        >
          {intro}
        </p>
      )}
    </div>
  )
}

/** Sözleşme ve gizlilik sayfalarındaki numaralı bölümler. */
export function ProseSection({
  heading,
  children,
}: {
  heading: string
  children: ReactNode
}) {
  return (
    <section className="border-t border-slate-200 pt-8">
      <h2 className="text-lg font-bold text-slate-900">{heading}</h2>

      <div className="mt-3 space-y-3 text-sm leading-6 text-slate-500">
        {children}
      </div>
    </section>
  )
}
