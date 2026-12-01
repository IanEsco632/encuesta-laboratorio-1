const TextAnswer = ({ questionId, value, onAnswer }) => {
  const answerId = `question-${questionId}-answer`

  function handleChange(event) {
    onAnswer(questionId, event.target.value)
  }

  return (
    <div className="field">
      <label htmlFor={answerId}>Tu respuesta</label>
      <textarea
        id={answerId}
        name={answerId}
        rows={2}
        value={value}
        onChange={handleChange}
      />
    </div>
  )
}

export default TextAnswer
