import { motion } from 'framer-motion'

const features = [
  '📊 Personalized macros',
  '🗓️ 7-day meal plan',
  '🛒 Shopping list',
  '⚡ Workout nutrition',
  '💧 Hydration targets',
  '💊 Supplement guide',
]

export default function StepWelcome({ onNext }) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6 relative overflow-hidden">
      {/* Background orbs */}
      <div className="absolute top-1/4 left-1/3 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/3 w-64 h-64 bg-teal-400/5 rounded-full blur-3xl pointer-events-none" />

      <motion.div
        className="text-center max-w-xl relative z-10"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <motion.div
          className="text-6xl mb-6 select-none"
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.15, type: 'spring', stiffness: 180 }}
        >
          🥗
        </motion.div>

        <motion.h1
          className="text-5xl md:text-6xl font-black text-white leading-tight mb-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          Your Perfect
          <br />
          <span className="text-emerald-400">Nutrition Plan</span>
        </motion.h1>

        <motion.p
          className="text-gray-400 text-lg mb-10 leading-relaxed"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.35 }}
        >
          AI-powered macros and weekly meal plans<br />
          personalized for your sport, body, and goals.
        </motion.p>

        <motion.div
          className="flex flex-wrap justify-center gap-2 mb-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.45 }}
        >
          {features.map(f => (
            <span key={f} className="bg-gray-900 border border-gray-800 text-gray-400 text-sm rounded-full px-4 py-1.5">
              {f}
            </span>
          ))}
        </motion.div>

        <motion.button
          onClick={onNext}
          className="bg-emerald-500 hover:bg-emerald-400 text-black font-bold text-lg px-12 py-4 rounded-2xl transition-colors duration-200"
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          Get started →
        </motion.button>

        <motion.p
          className="mt-5 text-gray-600 text-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
        >
          Takes about 2 minutes
        </motion.p>
      </motion.div>
    </div>
  )
}
