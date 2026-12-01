const Header = ({ answered, total }) => (
  <header className="site-header">
    <div className="layout">
      <h1>Encuesta de la clase</h1>
      <p aria-live="polite">Respondiste {answered} de {total} preguntas</p>
    </div>
  </header>
)

export default Header
