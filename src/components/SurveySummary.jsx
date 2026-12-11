import Button from './Button.jsx'
import Icon from './Icon.jsx'
import SummaryItem from './SummaryItem.jsx'

export default function SurveySummary({ values, onRestart }) {
  const { name, email, selectedMovie, comment } = values
  const summaryItems = [
    { label: 'ชื่อ', value: name },
    { label: 'อีเมล', value: email },
    { label: 'หนังที่เลือก', value: selectedMovie },
    { label: 'ความคิดเห็น', value: comment.trim() },
  ].filter((item) => item.value)

  return (
    <div className="survey-summary">
      <div className="survey-summary__panel">
        <h2 className="survey-summary__title">
          <Icon name="check" />
          ส่งแบบสำรวจสำเร็จ!
        </h2>
        <dl className="survey-summary__list">
          {summaryItems.map((item) => (
            <SummaryItem key={item.label} {...item} />
          ))}
        </dl>
      </div>
      <Button onClick={onRestart}>
        <Icon name="reset" />
        ทำแบบสำรวจใหม่
      </Button>
    </div>
  )
}
