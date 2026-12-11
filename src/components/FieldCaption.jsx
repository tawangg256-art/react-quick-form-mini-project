export default function FieldCaption({ label, required = false }) {
  return (
    <>
      {label}
      {required && (
        <span className="text-red-500" aria-hidden="true">
          {' '}
          *
        </span>
      )}
    </>
  )
}
