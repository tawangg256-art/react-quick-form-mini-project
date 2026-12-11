import FieldCaption from './FieldCaption.jsx'

export default function FormField({ id, label, required, children }) {
  return (
    <div className="field">
      <label className="field__label" htmlFor={id}>
        <FieldCaption label={label} required={required} />
      </label>
      {children}
    </div>
  )
}
