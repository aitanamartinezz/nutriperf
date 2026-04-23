import { motion } from 'framer-motion'

const container = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.08 } } }
const item = { hidden: { opacity: 0, y: 18 }, show: { opacity: 1, y: 0 } }

function SliderField({ label, value, min, max, step = 1, unit, onChange, markers }) {
  return (
    <div>
      <label className="block text-sm font-semibold text-gray-400 mb-2">
        {label}: <span className="text-white font-bold">{value}{unit}</span>
      </label>
      <input type="range" min={min} max={max} step={step} value={value} onChange={e => onChange(Number(e.target.value))} />
      {markers && (
        <div className="flex justify-between text-xs text-gray-600 mt-1">
          {markers.map(m => <span key={m}>{m}</span>)}
        </div>
      )}
    </div>
  )
}

export default function StepPersonal({ data, onChange, onNext, onBack }) {
  const bmi = data.weight_kg && data.height_cm
    ? (data.weight_kg / Math.pow(data.height_cm / 100, 2)).toFixed(1)
    : null

  const bmiInfo = bmi
    ? bmi < 18.5 ? { label: 'Underweight', color: 'text-blue-400' }
    : bmi < 25   ? { label: 'Healthy',     color: 'text-emerald-400' }
    : bmi < 30   ? { label: 'Overweight',  color: 'text-yellow-400' }
    :              { label: 'Obese',        color: 'text-red-400' }
    : null

  const canContinue = data.age > 0 && data.weight_kg > 0 && data.height_cm > 0

  return (
    <div className="min-h-screen flex items-center justify-center px-6 pt-24 pb-10">
      <div className="w-full max-w-lg">
        <motion.div variants={container} initial="hidden" animate="show" className="space-y-6">

          <motion.div variants={item}>
            <h2 className="text-3xl font-black text-white">Tell us about yourself</h2>
            <p className="text-gray-500 mt-1">Used for accurate BMR and calorie calculations</p>
          </motion.div>

          {/* Name */}
          <motion.div variants={item}>
            <label className="block text-sm font-semibold text-gray-400 mb-2">Name (optional)</label>
            <input
              type="text"
              placeholder="Your name"
              value={data.name}
              onChange={e => onChange('name', e.target.value)}
              className="w-full bg-gray-800 border border-gray-700 focus:border-emerald-500 text-white rounded-xl px-4 py-3 outline-none transition-colors"
            />
          </motion.div>

          {/* Gender */}
          <motion.div variants={item}>
            <label className="block text-sm font-semibold text-gray-400 mb-2">Biological sex</label>
            <div className="grid grid-cols-2 gap-3">
              {[{ v: 'male', l: '♂ Male' }, { v: 'female', l: '♀ Female' }].map(o => (
                <button
                  key={o.v}
                  onClick={() => onChange('gender', o.v)}
                  className={`py-3 rounded-xl border font-semibold transition-all ${
                    data.gender === o.v
                      ? 'bg-emerald-500/20 border-emerald-500 text-emerald-400'
                      : 'bg-gray-800 border-gray-700 text-gray-400 hover:border-gray-600'
                  }`}
                >
                  {o.l}
                </button>
              ))}
            </div>
          </motion.div>

          {/* Age */}
          <motion.div variants={item}>
            <SliderField label="Age" value={data.age} min={15} max={80} unit=" yrs"
              onChange={v => onChange('age', v)} markers={['15', '30', '45', '60', '80']} />
          </motion.div>

          {/* Height & Weight */}
          <motion.div variants={item} className="grid grid-cols-2 gap-5">
            <SliderField label="Height" value={data.height_cm} min={140} max={220} unit=" cm"
              onChange={v => onChange('height_cm', v)} markers={['140', '180', '220']} />
            <SliderField label="Weight" value={data.weight_kg} min={40} max={160} step={0.5} unit=" kg"
              onChange={v => onChange('weight_kg', v)} markers={['40', '100', '160']} />
          </motion.div>

          {/* BMI */}
          {bmi && (
            <motion.div variants={item} className="bg-gray-900 border border-gray-800 rounded-xl px-4 py-3 flex justify-between items-center">
              <span className="text-gray-500 text-sm">BMI</span>
              <span className={`font-bold text-base ${bmiInfo.color}`}>{bmi} — {bmiInfo.label}</span>
            </motion.div>
          )}

          {/* Nav */}
          <motion.div variants={item} className="flex gap-3 pt-1">
            <button onClick={onBack} className="flex-1 py-3 rounded-xl border border-gray-700 text-gray-400 hover:text-white hover:border-gray-500 transition-colors font-semibold">
              ← Back
            </button>
            <button
              onClick={onNext}
              disabled={!canContinue}
              className={`flex-[2] py-3 rounded-xl font-bold transition-all ${canContinue ? 'bg-emerald-500 hover:bg-emerald-400 text-black' : 'bg-gray-800 text-gray-600 cursor-not-allowed'}`}
            >
              Continue →
            </button>
          </motion.div>

        </motion.div>
      </div>
    </div>
  )
}
