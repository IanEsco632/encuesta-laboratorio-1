const formatProgress = (number, total) => `Pregunta ${number} de ${total}`

const QuestionCard = ({ question, number, total, children }) => {
  const progressId = `question-${question.id}-progress`

  return (
    <fieldset className="question-card" aria-describedby={progressId}>
      <legend>
        {question.text}
        {question.required ? " *" : ""}
      </legend>
      <p id={progressId} className="hint">{formatProgress(number, total)}</p>
      <div className="answers">{children}</div>
    </fieldset>
  )
}

export default QuestionCard
