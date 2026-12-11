export default function SummaryItem({ label, value }) {
  return (
    <div className="survey-summary__item">
      <dt className="survey-summary__label">{label}:</dt>
      <dd className="survey-summary__value">{value}</dd>
    </div>
  )
}
