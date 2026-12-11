import SurveyCard from './components/SurveyCard.jsx'
import SurveyForm from './components/SurveyForm.jsx'
import { useSurveyForm } from './hooks/useSurveyForm.js'

export default function App() {
  const { values, errors, handleChange, handleSubmit, resetForm } =
    useSurveyForm()

  return (
    <main className="app">
      <SurveyCard title="Movie Survey">
        <SurveyForm
          values={values}
          errors={errors}
          onChange={handleChange}
          onSubmit={handleSubmit}
          onReset={resetForm}
        />
      </SurveyCard>
    </main>
  )
}
