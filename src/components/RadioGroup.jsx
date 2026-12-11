import FieldCaption from './FieldCaption.jsx'
import FieldError from './FieldError.jsx'
import { FIELD_LABEL, FOCUS_RING } from '../styles/classNames.js'

export default function RadioGroup({
  legend,
  name,
  options,
  selectedValue,
  required,
  error,
  onChange,
}) {
  return (
    <fieldset
      className="mb-6"
      aria-describedby={error ? `${name}-error` : undefined}
    >
      <legend className={FIELD_LABEL}>
        <FieldCaption label={legend} required={required} />
      </legend>
      <div className={`grid gap-3 rounded-md border ${error ? 'border-red-500 p-3' : 'border-transparent'}`}>
        {options.map((option) => (
          <label className="flex cursor-pointer gap-2 rounded-md p-2 transition-colors hover:bg-slate-100" key={option.value}>
            <input
              className={`mt-0.5 size-4 accent-purple-700 ${FOCUS_RING}`}
              type="radio"
              name={name}
              value={option.value}
              checked={selectedValue === option.value}
              required={required}
              onChange={onChange}
            />
            <span className="grid gap-1 text-sm">
              <span className="font-semibold">{option.label}</span>
              <span className="text-neutral-500">
                {option.description}
              </span>
            </span>
          </label>
        ))}
      </div>
      <FieldError id={`${name}-error`} message={error} />
    </fieldset>
  )
}
