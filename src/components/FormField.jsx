import FieldCaption from './FieldCaption.jsx'
import FieldError from './FieldError.jsx'

export default function FormField({ id, label, required, error, children }) {
  return (
    <div className="field">
      <label className="field__label" htmlFor={id}>
        <FieldCaption label={label} required={required} />
      </label>
      {children}
      <FieldError id={`${id}-error`} message={error} />
    </div>
  )
}
