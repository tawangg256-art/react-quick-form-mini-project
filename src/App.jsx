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
    <main className="flex min-h-screen items-start justify-center bg-linear-to-br from-slate-100 to-slate-200 px-4 py-5 text-neutral-950">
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
