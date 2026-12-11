import { movies } from '../constants/movies.js'
import Button from './Button.jsx'
import Icon from './Icon.jsx'
import RadioGroup from './RadioGroup.jsx'
import TextAreaField from './TextAreaField.jsx'
import TextField from './TextField.jsx'

const movieOptions = movies.map(({ title, year, director }) => ({
  value: title,
  label: `${title} (${year})`,
  description: `Director: ${director}`,
}))

export default function SurveyForm({
  values,
  errors,
  onChange,
  onSubmit,
  onReset,
}) {
  return (
    <form className="survey-form" noValidate onSubmit={onSubmit}>
      <TextField
        label="ชื่อ"
        name="name"
        required
        placeholder="กรุณากรอกชื่อของคุณ"
        value={values.name}
        error={errors.name}
        onChange={onChange}
      />
      <TextField
        label="อีเมล"
        name="email"
        type="email"
        required
        placeholder="example@email.com"
        value={values.email}
        error={errors.email}
        onChange={onChange}
      />
      <RadioGroup
        legend="เลือกหนังที่คุณชอบ"
        name="selectedMovie"
        required
        options={movieOptions}
        selectedValue={values.selectedMovie}
        error={errors.selectedMovie}
        onChange={onChange}
      />
      <TextAreaField
        label="ความคิดเห็นเกี่ยวกับหนัง"
        name="comment"
        rows={4}
        placeholder="พิมพ์ความคิดเห็นของคุณที่นี่..."
        value={values.comment}
        onChange={onChange}
      />
      <div className="survey-form__actions">
        <Button variant="secondary" onClick={onReset}>
          <Icon name="reset" />
          รีเซ็ต
        </Button>
        <Button type="submit">
          <Icon name="send" />
          ส่งแบบสำรวจ
        </Button>
      </div>
    </form>
  )
}
