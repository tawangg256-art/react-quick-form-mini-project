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
    <div className="grid gap-6">
      <div className="rounded-lg border border-green-200 bg-green-50 p-4">
        <h2 className="mb-4 flex items-center gap-2 text-lg font-bold text-green-800">
          <Icon name="check" />
          ส่งแบบสำรวจสำเร็จ!
        </h2>
        <dl className="grid gap-3 text-sm">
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
