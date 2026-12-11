import SurveyCard from './components/SurveyCard.jsx'
import SurveyForm from './components/SurveyForm.jsx'
import SurveySummary from './components/SurveySummary.jsx'
import { useSurveyForm } from './hooks/useSurveyForm.js'

export default function App() {
  const {
    values,
    errors,
    isSubmitted,
    handleChange,
    handleSubmit,
    resetForm,
  } = useSurveyForm()

  return (
    <main className="app">
      <SurveyCard title="Movie Survey">
        {isSubmitted ? (
          <SurveySummary values={values} onRestart={resetForm} />
        ) : (
          <SurveyForm
            values={values}
            errors={errors}
            onChange={handleChange}
            onSubmit={handleSubmit}
            onReset={resetForm}
          />
        )}
      </SurveyCard>
    </main>
  )
}
