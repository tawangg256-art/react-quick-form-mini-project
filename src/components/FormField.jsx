import FieldCaption from './FieldCaption.jsx'
import FieldError from './FieldError.jsx'
import { FIELD_LABEL } from '../styles/classNames.js'

export default function FormField({ id, label, required, error, children }) {
  return (
    <div className="mb-6">
      <label className={FIELD_LABEL} htmlFor={id}>
        <FieldCaption label={label} required={required} />
      </label>
      {children}
      <FieldError id={`${id}-error`} message={error} />
    </div>
  )
}
