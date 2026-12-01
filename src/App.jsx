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
  const [firstQuestion, secondQuestion, thirdQuestion] = questions
  const [firstHoursOption, secondHoursOption, thirdHoursOption] = firstQuestion.options
  const [firstTopicOption, secondTopicOption, thirdTopicOption] = secondQuestion.options

  const handleAnswer = (questionId) => {
    console.log('Respuesta actualizada', questionId)
  }

  const handleClearAnswers = () => {
    console.log('Se solicitó borrar las respuestas')
  }

  return (
    <>
      <Header />
      <main className="layout">
        <Panel id="register" title="Registro">
          <RegisterForm />
        </Panel>

        <Panel id="survey" title="Preguntas">
          <QuestionCard question={firstQuestion} number={1} total={questions.length}>
            <ChoiceOption
              questionId={firstQuestion.id}
              option={firstHoursOption}
              required={firstQuestion.required}
              onAnswer={handleAnswer}
            />
            <ChoiceOption
              questionId={firstQuestion.id}
              option={secondHoursOption}
              required={firstQuestion.required}
              onAnswer={handleAnswer}
            />
            <ChoiceOption
              questionId={firstQuestion.id}
              option={thirdHoursOption}
              required={firstQuestion.required}
              onAnswer={handleAnswer}
            />
          </QuestionCard>

          <QuestionCard question={secondQuestion} number={2} total={questions.length}>
            <ChoiceOption
              questionId={secondQuestion.id}
              option={firstTopicOption}
              required={secondQuestion.required}
              onAnswer={handleAnswer}
            />
            <ChoiceOption
              questionId={secondQuestion.id}
              option={secondTopicOption}
              required={secondQuestion.required}
              onAnswer={handleAnswer}
            />
            <ChoiceOption
              questionId={secondQuestion.id}
              option={thirdTopicOption}
              required={secondQuestion.required}
              onAnswer={handleAnswer}
            />
          </QuestionCard>

          <QuestionCard question={thirdQuestion} number={3} total={questions.length}>
            <TextAnswer questionId={thirdQuestion.id} onAnswer={handleAnswer} />
          </QuestionCard>
          <button className="clear-answers" type="button" onClick={handleClearAnswers}>
            Borrar mis respuestas
          </button>
        </Panel>

        <Panel id="admin" title="Administración">
          <AdminQuestionForm />
        </Panel>
      </main>
      <Footer />
    </>
  )
}

export default App
