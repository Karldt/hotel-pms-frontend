// QUÉ: hook local para mostrar/ocultar un Toast con autocierre.
// POR QUÉ: T5 no cablea un provider global (eso es T6); cada pantalla puede usar feedback simple.
import { useCallback, useEffect, useRef, useState } from 'react'
import type { ToastVariant } from '../components/Toast'

export interface UseToastResult {
  visible: boolean
  message: string
  variant: ToastVariant
  showToast: (message: string, variant?: ToastVariant) => void
  hideToast: () => void
}

/**
 * QUÉ: maneja visibilidad, mensaje, variante y temporizador del Toast.
 * POR QUÉ: encapsula la lógica repetitiva y limpia el timer al desmontar.
 * @param duration Milisegundos antes del autocierre (por defecto 5000).
 */
export function useToast(duration = 5000): UseToastResult {
  const [visible, setVisible] = useState(false)
  const [message, setMessage] = useState('')
  const [variant, setVariant] = useState<ToastVariant>('info')

  // QUÉ: referencia al timer para poder cancelarlo/reiniciarlo.
  // POR QUÉ: evita autocierres duplicados al mostrar un toast nuevo.
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  const clearTimer = useCallback(() => {
    if (timerRef.current !== null) {
      clearTimeout(timerRef.current)
      timerRef.current = null
    }
  }, [])

  const hideToast = useCallback(() => {
    clearTimer()
    setVisible(false)
  }, [clearTimer])

  const showToast = useCallback(
    (newMessage: string, newVariant: ToastVariant = 'info') => {
      clearTimer()
      setMessage(newMessage)
      setVariant(newVariant)
      setVisible(true)
      timerRef.current = setTimeout(() => setVisible(false), duration)
    },
    [clearTimer, duration],
  )

  // QUÉ: limpia el timer al desmontar el componente.
  // POR QUÉ: evita actualizar estado de un componente desmontado.
  useEffect(() => clearTimer, [clearTimer])

  return { visible, message, variant, showToast, hideToast }
}
