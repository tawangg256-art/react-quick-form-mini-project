import { useState } from 'react'
import { INITIAL_SURVEY_VALUES } from '../constants/survey.js'
import { hasErrors, validateSurvey } from '../utils/validation.js'

export function useSurveyForm() {
  const [values, setValues] = useState(INITIAL_SURVEY_VALUES)
  const [errors, setErrors] = useState({})
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleChange = (event) => {
    const { name, value } = event.target
    setValues((currentValues) => ({ ...currentValues, [name]: value }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const nextErrors = validateSurvey(values)
    setErrors(nextErrors)
    setIsSubmitted(!hasErrors(nextErrors))
  }

  const resetForm = () => {
    setValues(INITIAL_SURVEY_VALUES)
    setErrors({})
    setIsSubmitted(false)
  }

  return { values, errors, isSubmitted, handleChange, handleSubmit, resetForm }
}
