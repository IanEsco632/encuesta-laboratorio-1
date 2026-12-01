const TextAnswer = ({ questionId, onAnswer }) => {
  const answerId = `question-${questionId}-answer`

  return (
    <div className="field">
      <label htmlFor={answerId}>Tu respuesta</label>
      <textarea
        id={answerId}
        name={answerId}
        rows={2}
        onChange={(event) => onAnswer(questionId, event.target.value)}
      />
    </div>
  )
}

export default TextAnswer
