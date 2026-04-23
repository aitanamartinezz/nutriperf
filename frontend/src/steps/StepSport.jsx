import { motion } from 'framer-motion'

const SPORTS = [
  { value: 'Running',             emoji: '🏃', label: 'Running' },
  { value: 'Gym / Weightlifting', emoji: '🏋️', label: 'Weightlifting' },
  { value: 'Cycling',             emoji: '🚴', label: 'Cycling' },
  { value: 'Swimming',            emoji: '🏊', label: 'Swimming' },
  { value: 'Football',            emoji: '⚽', label: 'Football' },
  { value: 'Basketball',          emoji: '🏀', label: 'Basketball' },
  { value: 'Tennis',              emoji: '🎾', label: 'Tennis' },
  { value: 'CrossFit',            emoji: '💪', label: 'CrossFit' },
  { value: 'Yoga / Pilates',      emoji: '🧘', label: 'Yoga / Pilates' },
  { value: 'Martial Arts',        emoji: '🥋', label: 'Martial Arts' },
  { value: 'Boxing',              emoji: '🥊', label: 'Boxing' },
  { value: 'Volleyball',          emoji: '🏐', label: 'Volleyball' },
  { value: 'Triathlon',           emoji: '🏅', label: 'Triathlon' },
  { value: 'Climbing',            emoji: '🧗', label: 'Climbing' },
  { value: 'Rowing',              emoji: '🚣', label: 'Rowing' },
  { value: 'Hockey',              emoji: '🏒', label: 'Hockey' },
]

const LEVELS = [
  { value: 'beginner',     label: 'Beginner',     desc: '< 1 year' },
  { value: 'intermediate', label: 'Intermediate', desc: '1–3 years' },
  { value: 'advanced',     label: 'Advanced',     desc: '3+ years' },
]

const MAX_SPORTS = 3

const container = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.04 } } }
const item      = { hidden: { opacity: 0, y: 14 }, show: { opacity: 1, y: 0 } }

export default function StepSport({ data, onChange, onNext, onBack }) {
  const sports = data.sports || []

  const toggle = (val) => {
    if (sports.includes(val)) {
      onChange('sports', sports.filter(s => s !== val))
    } else if (sports.length < MAX_SPORTS) {
      onChange('sports', [...sports, val])
    }
  }

  const canContinue = sports.length > 0

  return (
    <div className="min-h-screen flex items-center justify-center px-6 pt-24 pb-10">
      <div className="w-full max-w-lg">
        <motion.div variants={container} initial="hidden" animate="show" className="space-y-6">

          <motion.div variants={item}>
            <h2 className="text-3xl font-black text-white">Your sport(s)</h2>
            <p className="text-gray-500 mt-1">
              Select up to {MAX_SPORTS} — the plan will balance the nutritional demands of each
            </p>
          </motion.div>

          {/* Selection counter */}
          <motion.div variants={item} className="flex items-center gap-2">
            {[...Array(MAX_SPORTS)].map((_, i) => (
              <div
                key={i}
                className={`h-1.5 flex-1 rounded-full transition-all duration-300 ${
                  i < sports.length ? 'bg-emerald-400' : 'bg-gray-800'
                }`}
              />
            ))}
            <span className="text-gray-500 text-sm ml-1 w-12 text-right">{sports.length}/{MAX_SPORTS}</span>
          </motion.div>

          {/* Sport grid */}
          <motion.div variants={item} className="grid grid-cols-4 gap-2">
            {SPORTS.map(s => {
              const selected  = sports.includes(s.value)
              const maxed     = !selected && sports.length >= MAX_SPORTS
              return (
                <button
                  key={s.value}
                  onClick={() => toggle(s.value)}
                  disabled={maxed}
                  className={`flex flex-col items-center justify-center py-3 rounded-xl border transition-all ${
                    selected
                      ? 'bg-emerald-500/20 border-emerald-500 text-emerald-400'
                      : maxed
                      ? 'bg-gray-900/40 border-gray-800 text-gray-700 cursor-not-allowed'
                      : 'bg-gray-900 border-gray-800 text-gray-400 hover:border-gray-600 hover:text-gray-300'
                  }`}
                >
                  <span className="text-xl mb-1">{s.emoji}</span>
                  <span className="text-xs font-semibold leading-tight text-center">{s.label}</span>
                  {selected && <span className="text-emerald-500 text-xs mt-0.5">✓</span>}
                </button>
              )
            })}
          </motion.div>

          {/* Selected chips */}
          {sports.length > 0 && (
            <motion.div
              variants={item}
              className="flex flex-wrap gap-2"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              {sports.map(s => {
                const sport = SPORTS.find(sp => sp.value === s)
                return (
                  <span key={s} className="flex items-center gap-1.5 bg-emerald-500/15 border border-emerald-500/40 text-emerald-300 text-sm px-3 py-1 rounded-full">
                    {sport?.emoji} {s}
                    <button onClick={() => toggle(s)} className="text-emerald-600 hover:text-emerald-400 ml-0.5">×</button>
                  </span>
                )
              })}
            </motion.div>
          )}

          {/* Training days */}
          <motion.div variants={item}>
            <label className="block text-sm font-semibold text-gray-400 mb-2">
              Training days / week: <span className="text-white font-bold">{data.training_days}</span>
            </label>
            <input type="range" min="1" max="7" value={data.training_days}
              onChange={e => onChange('training_days', Number(e.target.value))} />
            <div className="flex justify-between text-xs text-gray-600 mt-1">
              {[1,2,3,4,5,6,7].map(d => <span key={d}>{d}</span>)}
            </div>
          </motion.div>

          {/* Session duration */}
          <motion.div variants={item}>
            <label className="block text-sm font-semibold text-gray-400 mb-2">
              Session duration: <span className="text-white font-bold">{data.session_duration_min} min</span>
            </label>
            <input type="range" min="20" max="180" step="10" value={data.session_duration_min}
              onChange={e => onChange('session_duration_min', Number(e.target.value))} />
            <div className="flex justify-between text-xs text-gray-600 mt-1">
              <span>20 min</span><span>1 h</span><span>2 h</span><span>3 h</span>
            </div>
          </motion.div>

          {/* Fitness level */}
          <motion.div variants={item}>
            <label className="block text-sm font-semibold text-gray-400 mb-2">Fitness level</label>
            <div className="grid grid-cols-3 gap-3">
              {LEVELS.map(l => (
                <button
                  key={l.value}
                  onClick={() => onChange('fitness_level', l.value)}
                  className={`py-3 px-2 rounded-xl border transition-all text-center ${
                    data.fitness_level === l.value
                      ? 'bg-emerald-500/20 border-emerald-500 text-emerald-400'
                      : 'bg-gray-900 border-gray-800 text-gray-400 hover:border-gray-600'
                  }`}
                >
                  <div className="font-semibold text-sm">{l.label}</div>
                  <div className="text-xs text-gray-500 mt-0.5">{l.desc}</div>
                </button>
              ))}
            </div>
          </motion.div>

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
