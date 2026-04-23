import { useState } from 'react'
import Questionnaire from './components/Questionnaire'
import Results from './components/Results'

const INITIAL_PROFILE = {
  name: '',
  age: 25,
  gender: 'male',
  height_cm: 175,
  weight_kg: 75,
  sports: [],
  training_days: 4,
  session_duration_min: 60,
  fitness_level: 'intermediate',
  goal: '',
  dietary_restrictions: [],
  allergies: '',
  disliked_foods: '',
  cooking_time: 'moderate',
}

export default function App() {
  const [profile, setProfile] = useState(INITIAL_PROFILE)
  const [plan, setPlan] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const generatePlan = async () => {
    setLoading(true)
    setError(null)
    try {
      const res = await fetch('http://localhost:8000/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(profile),
      })
      if (!res.ok) {
        const err = await res.json()
        throw new Error(err.detail || 'Failed to generate plan')
      }
      setPlan(await res.json())
    } catch (e) {
      setError(e.message)
    } finally {
      setLoading(false)
    }
  }

  const reset = () => {
    setPlan(null)
    setProfile(INITIAL_PROFILE)
    setError(null)
  }

  if (plan) return <Results plan={plan} onReset={reset} />

  return (
    <Questionnaire
      profile={profile}
      setProfile={setProfile}
      onSubmit={generatePlan}
      loading={loading}
      error={error}
    />
  )
}
