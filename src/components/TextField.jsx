import FormField from './FormField.jsx'
import { FIELD_CONTROL } from '../styles/classNames.js'

export default function TextField({
  label,
  name,
  type = 'text',
  required,
  error,
  ...inputProps
}) {
  return (
    <FormField id={name} label={label} required={required} error={error}>
      <input
        className={FIELD_CONTROL}
        id={name}
        name={name}
        type={type}
        aria-required={required}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${name}-error` : undefined}
        {...inputProps}
      />
    </FormField>
  )
}
