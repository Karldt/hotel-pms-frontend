// QUÉ: store global (módulo, sin React) para una única notificación Toast.
// POR QUÉ: `queryClient.ts` no puede renderizar ni usar hooks; un store desacoplado permite
//          que código no-React (onError global) dispare un toast y que la UI se suscriba.
import { useSyncExternalStore } from 'react'
import type { ToastVariant } from '../components/Toast'

export interface ToastState {
  message: string
  variant: ToastVariant
  visible: boolean
}

// QUÉ: estado "oculto" constante y reutilizado.
// POR QUÉ: useSyncExternalStore exige un snapshot con referencia estable; reutilizar el mismo
//          objeto evita re-renders infinitos y bucles.
const HIDDEN_STATE: ToastState = { message: '', variant: 'info', visible: false }

// QUÉ: ventanas de tiempo del toast global.
// POR QUÉ: autocierre tras 5 s (igual que useToast de T5) y dedupe de 3 s para no spamear
//          cuando varias queries fallan con el mismo 403.
const AUTO_HIDE_MS = 5000
const DEDUPE_WINDOW_MS = 3000

let state: ToastState = HIDDEN_STATE
let hideTimer: ReturnType<typeof setTimeout> | null = null
let lastPush: { message: string; at: number } | null = null
// QUÉ: conjunto de suscriptores (componentes React).
// POR QUÉ: patrón mínimo de store externo compatible con useSyncExternalStore.
const listeners = new Set<() => void>()

// QUÉ: notifica a todos los suscriptores.
// POR QUÉ: cada cambio de estado debe reflejarse en la UI suscrita.
function emit(): void {
  listeners.forEach((listener) => listener())
}

// QUÉ: reemplaza el estado y emite.
// POR QUÉ: centraliza la mutación para no olvidar notificar.
function setState(next: ToastState): void {
  state = next
  emit()
}

/**
 * QUÉ: muestra un toast (reemplaza el activo).
 * POR QUÉ: T6 usa un solo toast; si dos errores llegan seguidos, el último gana.
 *          Ignora mensajes idénticos repetidos dentro de la ventana de dedupe.
 */
export function pushToast(message: string, variant: ToastVariant = 'error'): void {
  const now = Date.now()

  // QUÉ: dedupe por mensaje.
  // POR QUÉ: QueryCache.onError dispara por cada query; un 403 común no debe generar N toasts.
  if (lastPush && lastPush.message === message && now - lastPush.at < DEDUPE_WINDOW_MS) {
    return
  }
  lastPush = { message, at: now }

  // QUÉ: cancela un autocierre pendiente antes de mostrar el nuevo toast.
  // POR QUÉ: evita que el timer viejo oculte el toast recién mostrado.
  if (hideTimer !== null) {
    clearTimeout(hideTimer)
    hideTimer = null
  }

  setState({ message, variant, visible: true })

  // QUÉ: autocierre del toast global.
  // POR QUÉ: feedback no bloqueante; el usuario también puede cerrarlo manualmente.
  hideTimer = setTimeout(() => {
    hideTimer = null
    setState(HIDDEN_STATE)
  }, AUTO_HIDE_MS)
}

/** QUÉ: oculta el toast y cancela el autocierre. POR QUÉ: cierre manual (botón X). */
export function clearToast(): void {
  if (hideTimer !== null) {
    clearTimeout(hideTimer)
    hideTimer = null
  }
  if (state.visible) {
    setState(HIDDEN_STATE)
  }
}

/** QUÉ: suscripción del store. POR QUÉ: contrato requerido por useSyncExternalStore. */
export function subscribe(listener: () => void): () => void {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

/** QUÉ: snapshot actual. POR QUÉ: referencia estable mientras no cambie el estado. */
export function getSnapshot(): ToastState {
  return state
}

/**
 * QUÉ: hook de lectura del toast global.
 * POR QUÉ: encapsula useSyncExternalStore (incluye getServerSnapshot para SSR/robustez).
 */
export function useToastStore(): ToastState {
  return useSyncExternalStore(subscribe, getSnapshot, getSnapshot)
}
