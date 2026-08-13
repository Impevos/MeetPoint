import { useEffect, useRef, useState } from 'react'
import { BrowserQRCodeReader, type IScannerControls } from '@zxing/browser'
import { useLanguage } from '../i18n/LanguageContext'

function QrScanner({ active, onDecode }: { active: boolean; onDecode: (text: string) => void }) {
  const { worker: t } = useLanguage()
  const videoRef = useRef<HTMLVideoElement>(null)
  const controlsRef = useRef<IScannerControls | null>(null)
  const onDecodeRef = useRef(onDecode)
  const [error, setError] = useState('')

  useEffect(() => {
    onDecodeRef.current = onDecode
  }, [onDecode])

  useEffect(() => {
    if (!active) return

    let cancelled = false
    setError('')
    const reader = new BrowserQRCodeReader()

    reader
      .decodeFromVideoDevice(undefined, videoRef.current!, (result) => {
        if (result) onDecodeRef.current(result.getText())
      })
      .then((controls) => {
        if (cancelled) {
          controls.stop()
        } else {
          controlsRef.current = controls
        }
      })
      .catch(() => {
        if (!cancelled) setError(t.scanner.cameraError)
      })

    return () => {
      cancelled = true
      controlsRef.current?.stop()
      controlsRef.current = null
    }
  }, [active, t.scanner.cameraError])

  if (!active) return null

  return (
    <div className="relative w-full max-w-xs mx-auto aspect-square rounded-2xl overflow-hidden bg-inverse-surface">
      <video ref={videoRef} className="w-full h-full object-cover" muted playsInline />
      <div className="absolute inset-8 border-2 border-primary/80 rounded-xl pointer-events-none" />
      {error && (
        <div className="absolute inset-0 flex items-center justify-center bg-inverse-surface/95 text-inverse-on-surface text-center p-4 font-body-sm text-body-sm">
          {error}
        </div>
      )}
    </div>
  )
}

export default QrScanner
