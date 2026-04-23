import { motion } from 'framer-motion'

const COOKING_LABELS = { quick: 'Quick (< 20 min)', moderate: 'Moderate (< 45 min)', any: 'No limit' }

export default function StepReview({ data, onSubmit, onBack, loading, error }) {
  const summary = [
    { emoji: '🏆', label: 'Sport(s)',    value: (data.sports || []).join(' · ') || '—' },
    { emoji: '🎯', label: 'Goal',        value: data.goal },
    { emoji: '📊', label: 'Body',        value: `${data.weight_kg} kg · ${data.height_cm} cm · ${data.age} yo · ${data.gender}` },
    { emoji: '📅', label: 'Training',    value: `${data.training_days}×/week · ${data.session_duration_min} min/session` },
    { emoji: '⭐', label: 'Level',       value: data.fitness_level },
    { emoji: '🥗', label: 'Diet',        value: (data.dietary_restrictions || []).length > 0 ? data.dietary_restrictions.join(', ') : 'No restrictions' },
    ...(data.allergies     ? [{ emoji: '⚠️', label: 'Allergies',      value: data.allergies }]     : []),
    ...(data.disliked_foods ? [{ emoji: '🚫', label: 'Disliked foods', value: data.disliked_foods }] : []),
    { emoji: '🍳', label: 'Cooking time', value: COOKING_LABELS[data.cooking_time] || data.cooking_time },
  ]

  const canSubmit = (data.sports || []).length > 0 && data.goal && !loading

  return (
    <div className="min-h-screen flex items-center justify-center px-6 pt-24 pb-10">
      <div className="w-full max-w-lg">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">

          <div>
            <h2 className="text-3xl font-black text-white">Looks good?</h2>
            <p className="text-gray-500 mt-1">Review your profile before generating your plan</p>
          </div>

          {/* Summary */}
          <div className="bg-gray-900 rounded-2xl border border-gray-800 divide-y divide-gray-800 overflow-hidden">
            {summary.map(s => (
              <div key={s.label} className="flex items-start gap-4 px-4 py-3">
                <span className="text-xl w-7 text-center flex-shrink-0 mt-0.5">{s.emoji}</span>
                <div className="min-w-0">
                  <div className="text-gray-500 text-xs uppercase tracking-wider">{s.label}</div>
                  <div className="text-white font-semibold text-sm capitalize break-words">{s.value || '—'}</div>
                </div>
              </div>
            ))}
          </div>

          {error && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-red-500/10 border border-red-500/40 text-red-400 rounded-xl px-4 py-3 text-sm"
            >
              {error}
            </motion.div>
          )}

          {/* Loading hints */}
          {loading && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-3">
              {[
                { label: '🧮 Calculating your personalised macros...', delay: 0 },
                { label: '🍽️ Building your 7-day meal plan...',        delay: 6 },
                { label: '🛒 Generating the weekly shopping list...',  delay: 20 },
              ].map(s => (
                <motion.div
                  key={s.label}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: s.delay }}
                  className="flex items-center gap-2 text-sm text-gray-500"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse flex-shrink-0" />
                  {s.label}
                </motion.div>
              ))}
              <p className="text-gray-600 text-xs text-center pt-1">
                Usually takes 20–40 seconds — the AI is writing your full plan
              </p>
            </motion.div>
          )}

          <div className="flex gap-3 pt-1">
            <button
              onClick={onBack}
              disabled={loading}
              className="flex-1 py-3 rounded-xl border border-gray-700 text-gray-400 hover:text-white hover:border-gray-500 transition-colors font-semibold disabled:opacity-40"
            >
              ← Back
            </button>
            <button
              onClick={onSubmit}
              disabled={!canSubmit}
              className={`flex-[2] py-3 rounded-xl font-bold transition-all flex items-center justify-center gap-2 ${
                canSubmit ? 'bg-emerald-500 hover:bg-emerald-400 text-black' : 'bg-gray-800 text-gray-600 cursor-not-allowed'
              }`}
            >
              {loading ? (
                <>
                  <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                  Generating...
                </>
              ) : '🚀 Generate my plan'}
            </button>
          </div>

        </motion.div>
      </div>
    </div>
  )
}
