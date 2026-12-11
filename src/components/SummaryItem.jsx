export default function SummaryItem({ label, value }) {
  return (
    <div className="grid grid-cols-3 gap-1">
      <dt className="font-semibold text-neutral-500">{label}:</dt>
      <dd className="col-span-2 whitespace-pre-wrap wrap-anywhere">{value}</dd>
    </div>
  )
}
