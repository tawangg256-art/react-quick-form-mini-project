import FieldCaption from './FieldCaption.jsx'

export default function RadioGroup({
  legend,
  name,
  options,
  selectedValue,
  required,
  onChange,
}) {
  return (
    <fieldset className="field radio-group">
      <legend className="field__label">
        <FieldCaption label={legend} required={required} />
      </legend>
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
    </fieldset>
  )
}
