const ChoiceOption = ({ questionId, option, required = false, onAnswer }) => {
  const groupName = `question-${questionId}`
  const optionId = `${groupName}-${option.value}`

  return (
    <div className="choice">
      <input
        id={optionId}
        name={groupName}
        type="radio"
        value={option.value}
        required={required}
        onChange={(event) => onAnswer(questionId, event.target.value)}
      />
      <label htmlFor={optionId}>{option.label}</label>
    </div>
  )
}

export default ChoiceOption
