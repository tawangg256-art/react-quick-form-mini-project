import FormField from './FormField.jsx'
import { FIELD_CONTROL } from '../styles/classNames.js'

export default function TextAreaField({ label, name, ...textareaProps }) {
  return (
    <FormField id={name} label={label}>
      <textarea
        className={`min-h-20 resize-y ${FIELD_CONTROL}`}
        id={name}
        name={name}
        {...textareaProps}
      />
    </FormField>
  )
}
