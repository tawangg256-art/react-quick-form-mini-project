import FieldCaption from './FieldCaption.jsx'
import FieldError from './FieldError.jsx'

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
      className={`field radio-group${error ? ' radio-group--invalid' : ''}`}
      aria-describedby={error ? `${name}-error` : undefined}
    >
      <legend className="field__label">
        <FieldCaption label={legend} required={required} />
      </legend>
      <div className="radio-group__options">
        {options.map((option) => (
          <label className="radio-group__option" key={option.value}>
            <input
              className="radio-group__input"
              type="radio"
              name={name}
              value={option.value}
              checked={selectedValue === option.value}
              required={required}
              onChange={onChange}
            />
            <span className="radio-group__text">
              <span className="radio-group__label">{option.label}</span>
              <span className="radio-group__description">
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
