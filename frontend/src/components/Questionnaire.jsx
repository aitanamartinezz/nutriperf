import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import StepWelcome from '../steps/StepWelcome'
import StepPersonal from '../steps/StepPersonal'
import StepSport from '../steps/StepSport'
import StepGoal from '../steps/StepGoal'
import StepDiet from '../steps/StepDiet'
import StepReview from '../steps/StepReview'

const TOTAL_STEPS = 5 // excluding welcome (step 0)

const variants = {
  enter: (dir) => ({ x: dir > 0 ? '100%' : '-100%', opacity: 0 }),
  center: { x: 0, opacity: 1, transition: { duration: 0.38, ease: [0.25, 0.46, 0.45, 0.94] } },
  exit: (dir) => ({ x: dir > 0 ? '-100%' : '100%', opacity: 0, transition: { duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] } }),
}

export default function Questionnaire({ profile, setProfile, onSubmit, loading, error }) {
  const [step, setStep] = useState(0)
  const [direction, setDirection] = useState(1)

  const goNext = () => { setDirection(1);  setStep(s => s + 1) }
  const goBack = () => { setDirection(-1); setStep(s => s - 1) }
  const update  = (field, value) => setProfile(p => ({ ...p, [field]: value }))

  const steps = [
    <StepWelcome onNext={goNext} />,
    <StepPersonal data={profile} onChange={update} onNext={goNext} onBack={goBack} />,
    <StepSport    data={profile} onChange={update} onNext={goNext} onBack={goBack} />,
    <StepGoal     data={profile} onChange={update} onNext={goNext} onBack={goBack} />,
    <StepDiet     data={profile} onChange={update} onNext={goNext} onBack={goBack} />,
    <StepReview   data={profile} onSubmit={onSubmit} onBack={goBack} loading={loading} error={error} />,
  ]

  const progress = step === 0 ? 0 : (step / TOTAL_STEPS) * 100

  return (
    <div className="min-h-screen bg-gray-950 overflow-hidden relative">
      {/* Progress bar */}
      {step > 0 && (
        <div className="fixed top-0 left-0 right-0 z-50">
          <div className="h-0.5 bg-gray-800">
            <motion.div
              className="h-full bg-emerald-400"
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.4, ease: 'easeInOut' }}
            />
          </div>
          <div className="flex justify-between items-center px-6 py-3 bg-gray-950/70 backdrop-blur">
            <span className="text-gray-500 text-sm">Step {step} of {TOTAL_STEPS}</span>
            <span className="text-emerald-400 text-sm font-bold tracking-wide">NUTRIPERF</span>
          </div>
        </div>
      )}

      <AnimatePresence mode="wait" custom={direction}>
        <motion.div
          key={step}
          custom={direction}
          variants={variants}
          initial="enter"
          animate="center"
          exit="exit"
          className="min-h-screen"
        >
          {steps[step]}
        </motion.div>
      </AnimatePresence>
    </div>
  )
}
