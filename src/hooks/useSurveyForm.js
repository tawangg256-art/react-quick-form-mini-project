import { useState } from 'react'
import { INITIAL_SURVEY_VALUES } from '../constants/survey.js'

export function useSurveyForm() {
  const [values, setValues] = useState(INITIAL_SURVEY_VALUES)

  const handleChange = (event) => {
    const { name, value } = event.target
    setValues((currentValues) => ({ ...currentValues, [name]: value }))
  }

  const resetForm = () => {
    setValues(INITIAL_SURVEY_VALUES)
  }

  return { values, handleChange, resetForm }
}
