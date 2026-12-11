import FormField from './FormField.jsx'

export default function TextField({
  label,
  name,
  type = 'text',
  required,
  ...inputProps
}) {
  return (
    <FormField id={name} label={label} required={required}>
      <input
        className="field__control"
        id={name}
        name={name}
        type={type}
        aria-required={required}
        {...inputProps}
      />
    </FormField>
  )
}
