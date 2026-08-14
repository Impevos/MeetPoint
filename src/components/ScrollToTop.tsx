import { useLayoutEffect } from 'react'
import { useLocation, useNavigationType } from 'react-router-dom'

/**
 * Rota değişince sayfayı başa sarar.
 *
 * Tek sayfalık uygulamada gezinme sırasında tarayıcı kaydırma konumunu
 * koruyor; footer gibi sayfa sonundaki bir bağlantıya tıklandığında açılan
 * ekran da en altından başlıyordu.
 *
 * Notlar:
 * - `behavior: 'instant'` şart: `index.css` içinde `html { scroll-behavior:
 *   smooth }` var, düz `scrollTo(0, 0)` her gezinmede yukarı doğru animasyon
 *   oynatırdı.
 * - Geri/ileri (POP) hariç: orada tarayıcının kendi kaydırma geri yüklemesi
 *   devrede ve kullanıcı bıraktığı yere dönmeyi bekler.
 * - Bağımlılık yalnızca `pathname`: arama parametresi değiştiğinde (liste
 *   filtreleri) sayfanın başa sarmaması gerekiyor.
 */
function ScrollToTop() {
  const { pathname } = useLocation()
  const navigationType = useNavigationType()

  useLayoutEffect(() => {
    if (navigationType === 'POP') return
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
  }, [pathname, navigationType])

  return null
}

export default ScrollToTop
