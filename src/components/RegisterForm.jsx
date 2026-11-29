const RegisterForm = () => (
  <form className="register-form">
    <div className="field-grid">
      <div className="field">
        <label htmlFor="register-name">Nombre</label>
        <input id="register-name" name="name" type="text" autoComplete="name" />
      </div>
      <div className="field">
        <label htmlFor="register-email">Correo</label>
        <input
          id="register-email"
          name="email"
          type="email"
          autoComplete="email"
          aria-describedby="email-hint"
        />
        <p className="hint" id="email-hint">Usa tu correo institucional.</p>
      </div>
      <div className="field">
        <label htmlFor="register-career">Carrera</label>
        <input id="register-career" name="career" type="text" />
      </div>
    </div>
    <button type="button">Comenzar encuesta</button>
  </form>
)

export default RegisterForm
