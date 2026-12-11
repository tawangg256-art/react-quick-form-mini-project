export default function FieldError({ id, message }) {
  if (!message) return null

  return (
    <p className="mt-2 text-sm text-red-500" id={id} role="alert">
      {message}
    </p>
  )
}
