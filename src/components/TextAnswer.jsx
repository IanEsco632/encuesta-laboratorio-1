const TextAnswer = ({ questionId }) => {
  const answerId = `question-${questionId}-answer`

  return (
    <div className="field">
      <label htmlFor={answerId}>Tu respuesta</label>
      <textarea id={answerId} name={answerId} rows={2} />
    </div>
  )
}

export default TextAnswer
