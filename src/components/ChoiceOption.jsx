const ChoiceOption = ({ questionId, option, required = false }) => {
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
      />
      <label htmlFor={optionId}>{option.label}</label>
    </div>
  )
}

export default ChoiceOption
