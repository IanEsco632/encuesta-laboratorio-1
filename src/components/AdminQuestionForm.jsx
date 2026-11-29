const AdminQuestionForm = () => (
  <form className="admin-form">
    <div className="field-grid admin-fields">
      <div className="field">
        <label htmlFor="admin-text">Texto de la pregunta</label>
        <textarea id="admin-text" name="text" rows={2} />
      </div>
      <div className="field">
        <label htmlFor="admin-type">Tipo</label>
        <select id="admin-type" name="type">
          <option value="single">Opción única</option>
          <option value="text">Texto libre</option>
        </select>
      </div>
      <div className="field">
        <label htmlFor="admin-options">Opciones (una por línea)</label>
        <textarea id="admin-options" name="options" rows={2} />
      </div>
    </div>
    <div className="choice">
      <input id="admin-required" name="required" type="checkbox" />
      <label htmlFor="admin-required">Obligatoria</label>
    </div>
    <button type="button">Agregar pregunta</button>
  </form>
)

export default AdminQuestionForm
