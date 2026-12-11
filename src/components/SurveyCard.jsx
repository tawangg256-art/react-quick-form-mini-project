export default function SurveyCard({ title, children }) {
  return (
    <section className="survey-card">
      <header className="survey-card__header">
        <h1 className="survey-card__title">{title}</h1>
      </header>
      <div className="survey-card__body">{children}</div>
    </section>
  )
}
