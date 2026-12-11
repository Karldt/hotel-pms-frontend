// QUÉ: host único que conecta el store global con el componente Toast.
// POR QUÉ: se monta una sola vez en providers.tsx y reacciona a errores disparados
//          desde fuera de React (queryClient). El Toast ya se posiciona fixed bottom-4 right-4 z-50.
import { Toast } from './Toast'
import { clearToast, useToastStore } from '../lib/toastStore'

/**
 * QUÉ: renderiza el Toast global cuando el store está visible.
 * POR QUÉ: punto único de feedback; no duplica estilos ni posición (los aporta <Toast />).
 */
export function ToastHost() {
  const { visible, message, variant } = useToastStore()

  if (!visible) return null

  return <Toast variant={variant} message={message} onClose={clearToast} />
}
