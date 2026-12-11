// QUÉ: barra superior del layout principal.
// POR QUÉ: muestra la identidad de la aplicación de forma consistente en pantallas autenticadas.
export function Topbar() {
  return (
    // QUÉ: header con altura y borde inferior definidos por el diseño T3.
    // POR QUÉ: separa visualmente la navegación superior del contenido usando tokens Obsidian.
    <header
      style={{
        height: '64px',
        borderBottom: '1px solid var(--color-border)',
        display: 'flex',
        alignItems: 'center',
        paddingLeft: '24px',
        paddingRight: '24px',
        background: 'var(--color-obsidian-950)',
      }}
    >
      {/* QUÉ: título principal de la aplicación.
          POR QUÉ: identifica el sistema PMS en el layout base. */}
      <h1
        style={{
          margin: 0,
          fontSize: '18px',
          fontWeight: 600,
          color: 'var(--color-text-primary)',
        }}
      >
        Hotel PMS
      </h1>
    </header>
  )
}
