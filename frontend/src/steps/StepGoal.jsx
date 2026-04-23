import { motion } from 'framer-motion'

const GOALS = [
  {
    value: 'Lose fat',
    emoji: '🔥',
    title: 'Lose fat',
    desc: 'Reduce body fat while preserving muscle mass',
    tag: 'Caloric deficit + high protein',
    color: 'border-orange-500 bg-orange-500/10 text-orange-400',
    tagColor: 'bg-orange-500/10 text-orange-600',
  },
  {
    value: 'Build muscle',
    emoji: '💪',
    title: 'Build muscle',
    desc: 'Maximize muscle growth and strength gains',
    tag: 'Caloric surplus + progressive overload',
    color: 'border-blue-500 bg-blue-500/10 text-blue-400',
    tagColor: 'bg-blue-500/10 text-blue-600',
  },
  {
    value: 'Improve performance',
    emoji: '⚡',
    title: 'Peak performance',
    desc: 'Optimize energy, endurance and recovery',
    tag: 'Carb periodization + nutrient timing',
    color: 'border-yellow-500 bg-yellow-500/10 text-yellow-400',
    tagColor: 'bg-yellow-500/10 text-yellow-600',
  },
  {
    value: 'Maintenance',
    emoji: '🎯',
    title: 'Maintenance',
    desc: 'Stay at current weight and improve body composition',
    tag: 'TDEE calories + balanced macros',
    color: 'border-emerald-500 bg-emerald-500/10 text-emerald-400',
    tagColor: 'bg-emerald-500/10 text-emerald-600',
  },
]

export default function StepGoal({ data, onChange, onNext, onBack }) {
  const canContinue = !!data.goal

  return (
    <div className="min-h-screen flex items-center justify-center px-6 pt-24 pb-10">
      <div className="w-full max-w-lg">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">

          <div>
            <h2 className="text-3xl font-black text-white">What's your goal?</h2>
            <p className="text-gray-500 mt-1">This defines your caloric targets and macro split</p>
          </div>

          <div className="space-y-3">
            {GOALS.map((g, i) => (
              <motion.button
                key={g.value}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.07 }}
                onClick={() => onChange('goal', g.value)}
                className={`w-full text-left p-4 rounded-2xl border-2 transition-all ${
                  data.goal === g.value ? g.color : 'border-gray-800 bg-gray-900 hover:border-gray-700'
                }`}
              >
                <div className="flex items-center gap-4">
                  <span className="text-3xl">{g.emoji}</span>
                  <div className="flex-1 min-w-0">
                    <div className={`font-bold text-lg ${data.goal === g.value ? '' : 'text-white'}`}>
                      {g.title}
                    </div>
                    <div className="text-gray-400 text-sm mt-0.5">{g.desc}</div>
                  </div>
                  <span className={`text-xs px-2 py-1 rounded-lg whitespace-nowrap hidden sm:block ${
                    data.goal === g.value ? g.tagColor : 'bg-gray-800 text-gray-600'
                  }`}>
                    {g.tag}
                  </span>
                </div>
              </motion.button>
            ))}
          </div>

          <div className="flex gap-3 pt-1">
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
          </div>

        </motion.div>
      </div>
    </div>
  )
}
