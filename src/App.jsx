import { useState } from 'react'
import AdminQuestionForm from './components/AdminQuestionForm.jsx'
import ChoiceOption from './components/ChoiceOption.jsx'
import Footer from './components/Footer.jsx'
import Header from './components/Header.jsx'
import Panel from './components/Panel.jsx'
import QuestionCard from './components/QuestionCard.jsx'
import RegisterForm from './components/RegisterForm.jsx'
import TextAnswer from './components/TextAnswer.jsx'
import questions from './data/questions.js'

function App() {
  const [answers, setAnswers] = useState({})
  const [firstQuestion, secondQuestion, thirdQuestion] = questions
  const [firstHoursOption, secondHoursOption, thirdHoursOption] = firstQuestion.options
  const [firstTopicOption, secondTopicOption, thirdTopicOption] = secondQuestion.options

  const answeredCount = Object.values(answers).filter((answer) => answer.trim() !== '').length

  const handleAnswer = (questionId, value) => {
    setAnswers((previousAnswers) => ({ ...previousAnswers, [questionId]: value }))
    console.log('Respuesta actualizada', questionId)
  }

  const handleClearAnswers = () => {
    setAnswers({})
    console.log('Respuestas borradas')
  }

  return (
    <>
      <Header answered={answeredCount} total={questions.length} />
      <main className="layout">
        <Panel title="Registro">
          <RegisterForm />
        </Panel>

        <Panel title="Preguntas">
          <QuestionCard question={firstQuestion} number={1} total={questions.length}>
            <ChoiceOption
              questionId={firstQuestion.id}
              option={firstHoursOption}
              checked={answers[firstQuestion.id] === firstHoursOption.value}
              required={firstQuestion.required}
              onAnswer={handleAnswer}
            />
            <ChoiceOption
              questionId={firstQuestion.id}
              option={secondHoursOption}
              checked={answers[firstQuestion.id] === secondHoursOption.value}
              required={firstQuestion.required}
              onAnswer={handleAnswer}
            />
            <ChoiceOption
              questionId={firstQuestion.id}
              option={thirdHoursOption}
              checked={answers[firstQuestion.id] === thirdHoursOption.value}
              required={firstQuestion.required}
              onAnswer={handleAnswer}
            />
          </QuestionCard>

          <QuestionCard question={secondQuestion} number={2} total={questions.length}>
            <ChoiceOption
              questionId={secondQuestion.id}
              option={firstTopicOption}
              checked={answers[secondQuestion.id] === firstTopicOption.value}
              required={secondQuestion.required}
              onAnswer={handleAnswer}
            />
            <ChoiceOption
              questionId={secondQuestion.id}
              option={secondTopicOption}
              checked={answers[secondQuestion.id] === secondTopicOption.value}
              required={secondQuestion.required}
              onAnswer={handleAnswer}
            />
            <ChoiceOption
              questionId={secondQuestion.id}
              option={thirdTopicOption}
              checked={answers[secondQuestion.id] === thirdTopicOption.value}
              required={secondQuestion.required}
              onAnswer={handleAnswer}
            />
          </QuestionCard>

          <QuestionCard question={thirdQuestion} number={3} total={questions.length}>
            <TextAnswer
              questionId={thirdQuestion.id}
              value={answers[thirdQuestion.id] ?? ''}
              onAnswer={handleAnswer}
            />
          </QuestionCard>
          <button
            className="clear-answers"
            type="button"
            onClick={handleClearAnswers}
            disabled={answeredCount === 0}
          >
            Borrar mis respuestas
          </button>
        </Panel>

        <Panel title="Administración">
          <AdminQuestionForm />
        </Panel>
      </main>
      <Footer />
    </>
  )
}

export default App
