const ChoiceOption = ({ questionId, option, required = false, checked, onAnswer }) => {
  const groupName = `question-${questionId}`
  const optionId = `${groupName}-${option.value}`

  function handleChange(event) {
    onAnswer(questionId, event.target.value)
  }

  return (
    <div className="choice">
      <input
        id={optionId}
        name={groupName}
        type="radio"
        value={option.value}
        required={required}
        checked={checked}
        onChange={handleChange}
      />
      <label htmlFor={optionId}>{option.label}</label>
    </div>
  )
}

export default ChoiceOption
