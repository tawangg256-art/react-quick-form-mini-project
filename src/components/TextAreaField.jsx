import FormField from './FormField.jsx'

export default function TextAreaField({ label, name, ...textareaProps }) {
  return (
    <FormField id={name} label={label}>
      <textarea
        className="field__control field__control--multiline"
        id={name}
        name={name}
        {...textareaProps}
      />
    </FormField>
  )
}
