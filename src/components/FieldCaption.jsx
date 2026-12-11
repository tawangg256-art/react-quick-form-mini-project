export default function FieldCaption({ label, required = false }) {
  return (
    <>
      {label}
      {required && (
        <span className="field__required" aria-hidden="true">
          {' '}
          *
        </span>
      )}
    </>
  )
}
