import Button from './Button.jsx'
import TextAreaField from './TextAreaField.jsx'
import TextField from './TextField.jsx'

export default function SurveyForm({ values, onChange, onReset }) {
  return (
    <form
      className="survey-form"
      noValidate
      onSubmit={(event) => event.preventDefault()}
    >
      <TextField
        label="ชื่อ"
        name="name"
        required
        placeholder="กรุณากรอกชื่อของคุณ"
        value={values.name}
        onChange={onChange}
      />
      <TextField
        label="อีเมล"
        name="email"
        type="email"
        required
        placeholder="example@email.com"
        value={values.email}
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
          รีเซ็ต
        </Button>
        <Button type="submit">ส่งแบบสำรวจ</Button>
      </div>
    </form>
  )
}
