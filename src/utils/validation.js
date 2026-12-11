const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function validateName(name) {
  return name.trim() ? '' : 'โปรดใส่ชื่อของคุณ'
}

export function validateEmail(email) {
  const trimmedEmail = email.trim()
  if (!trimmedEmail) return 'โปรดใส่อีเมลของคุณ'
  return EMAIL_PATTERN.test(trimmedEmail) ? '' : 'รูปแบบอีเมลไม่ถูกต้อง'
}

export function validateSelectedMovie(selectedMovie) {
  return selectedMovie ? '' : 'กรุณาเลือกหนังที่คุณชอบ'
}

export function validateSurvey({ name, email, selectedMovie }) {
  return {
    name: validateName(name),
    email: validateEmail(email),
    selectedMovie: validateSelectedMovie(selectedMovie),
  }
}

export function hasErrors(errors) {
  return Object.values(errors).some(Boolean)
}
