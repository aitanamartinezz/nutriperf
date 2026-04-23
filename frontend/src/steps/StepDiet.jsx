import { motion } from 'framer-motion'

const RESTRICTIONS = [
  { value: 'Vegetarian',  emoji: '🥦' },
  { value: 'Vegan',       emoji: '🌱' },
  { value: 'Gluten-free', emoji: '🌾' },
  { value: 'Dairy-free',  emoji: '🥛' },
  { value: 'Keto',        emoji: '🥑' },
  { value: 'Paleo',       emoji: '🥩' },
  { value: 'Halal',       emoji: '☪️' },
  { value: 'Kosher',      emoji: '✡️' },
  { value: 'Nut-free',    emoji: '🚫' },
  { value: 'Low FODMAP',  emoji: '🫃' },
]

const COOKING_TIMES = [
  {
    value: 'quick',
    label: 'Quick',
    desc: '< 20 min / meal',
    emoji: '⚡',
    hint: 'No-cook, batch prep, microwave-friendly recipes',
  },
  {
    value: 'moderate',
    label: 'Moderate',
    desc: '< 45 min / meal',
    emoji: '🍳',
    hint: 'Standard stovetop and oven cooking',
  },
  {
    value: 'any',
    label: 'No limit',
    desc: 'Up to 90 min',
    emoji: '👨‍🍳',
    hint: 'Elaborate recipes and meal prep batches welcome',
  },
]

export default function StepDiet({ data, onChange, onNext, onBack }) {
  const toggle = (val) => {
    const cur = data.dietary_restrictions || []
    onChange('dietary_restrictions', cur.includes(val) ? cur.filter(r => r !== val) : [...cur, val])
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-6 pt-24 pb-10">
      <div className="w-full max-w-lg">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-7">

          <div>
            <h2 className="text-3xl font-black text-white">Diet & kitchen preferences</h2>
            <p className="text-gray-500 mt-1">The more you tell us, the better the plan fits your life</p>
          </div>

          {/* Dietary restrictions */}
          <div>
            <label className="block text-sm font-semibold text-gray-400 mb-3">
              Dietary restrictions <span className="text-gray-600 font-normal">(select all that apply)</span>
            </label>
            <div className="flex flex-wrap gap-2">
              {RESTRICTIONS.map(r => {
                const active = (data.dietary_restrictions || []).includes(r.value)
                return (
                  <motion.button
                    key={r.value}
                    onClick={() => toggle(r.value)}
                    whileTap={{ scale: 0.95 }}
                    className={`flex items-center gap-1.5 px-4 py-2 rounded-full border text-sm font-semibold transition-all ${
                      active
                        ? 'bg-emerald-500/20 border-emerald-500 text-emerald-400'
                        : 'bg-gray-900 border-gray-700 text-gray-400 hover:border-gray-500 hover:text-gray-300'
                    }`}
                  >
                    <span>{r.emoji}</span>
                    <span>{r.value}</span>
                    {active && <span className="text-emerald-500">✓</span>}
                  </motion.button>
                )
              })}
            </div>
          </div>

          {/* Allergies */}
          <div>
            <label className="block text-sm font-semibold text-gray-400 mb-2">
              Allergies / intolerances <span className="text-gray-600 font-normal">(optional)</span>
            </label>
            <input
              type="text"
              placeholder="e.g. shellfish, soy, lactose, eggs..."
              value={data.allergies}
              onChange={e => onChange('allergies', e.target.value)}
              className="w-full bg-gray-800 border border-gray-700 focus:border-emerald-500 text-white rounded-xl px-4 py-3 outline-none transition-colors"
            />
          </div>

          {/* Disliked foods */}
          <div>
            <label className="block text-sm font-semibold text-gray-400 mb-2">
              Foods you dislike <span className="text-gray-600 font-normal">(will never appear in your plan)</span>
            </label>
            <textarea
              rows={2}
              placeholder="e.g. liver, brussels sprouts, anchovies, blue cheese..."
              value={data.disliked_foods}
              onChange={e => onChange('disliked_foods', e.target.value)}
              className="w-full bg-gray-800 border border-gray-700 focus:border-emerald-500 text-white rounded-xl px-4 py-3 outline-none transition-colors resize-none"
            />
            <p className="text-gray-600 text-xs mt-1">The AI will strictly avoid everything you list here.</p>
          </div>

          {/* Cooking time */}
          <div>
            <label className="block text-sm font-semibold text-gray-400 mb-3">
              How much time do you have to cook?
            </label>
            <div className="grid grid-cols-3 gap-3">
              {COOKING_TIMES.map(ct => (
                <button
                  key={ct.value}
                  onClick={() => onChange('cooking_time', ct.value)}
                  className={`py-3 px-2 rounded-xl border transition-all text-center ${
                    data.cooking_time === ct.value
                      ? 'bg-emerald-500/20 border-emerald-500 text-emerald-400'
                      : 'bg-gray-900 border-gray-800 text-gray-400 hover:border-gray-600'
                  }`}
                >
                  <div className="text-xl mb-1">{ct.emoji}</div>
                  <div className="font-semibold text-sm">{ct.label}</div>
                  <div className="text-xs text-gray-500 mt-0.5">{ct.desc}</div>
                </button>
              ))}
            </div>
            {data.cooking_time && (
              <p className="text-gray-600 text-xs mt-2">
                {COOKING_TIMES.find(c => c.value === data.cooking_time)?.hint}
              </p>
            )}
          </div>

          {/* Nav */}
          <div className="flex gap-3 pt-1">
            <button onClick={onBack} className="flex-1 py-3 rounded-xl border border-gray-700 text-gray-400 hover:text-white hover:border-gray-500 transition-colors font-semibold">
              ← Back
            </button>
            <button
              onClick={onNext}
              className="flex-[2] py-3 rounded-xl font-bold bg-emerald-500 hover:bg-emerald-400 text-black transition-all"
            >
              Continue →
            </button>
          </div>

        </motion.div>
      </div>
    </div>
  )
}
