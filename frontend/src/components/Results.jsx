import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const MACRO_CONFIG = {
  proteinas_g:     { label: 'Protein',  unit: 'g', color: '#34d399', calPerG: 4  },
  carbohidratos_g: { label: 'Carbs',    unit: 'g', color: '#60a5fa', calPerG: 4  },
  grasas_g:        { label: 'Fats',     unit: 'g', color: '#f59e0b', calPerG: 9  },
  fibra_g:         { label: 'Fiber',    unit: 'g', color: '#a78bfa', calPerG: 0  },
}

const MEAL_STYLE = {
  breakfast: { icon: '🌅', accent: 'text-amber-400',   bg: 'bg-amber-500/10',   border: 'border-amber-500/20'  },
  lunch:     { icon: '☀️', accent: 'text-sky-400',     bg: 'bg-sky-500/10',     border: 'border-sky-500/20'    },
  snack:     { icon: '⚡', accent: 'text-emerald-400', bg: 'bg-emerald-500/10', border: 'border-emerald-500/20'},
  dinner:    { icon: '🌙', accent: 'text-purple-400',  bg: 'bg-purple-500/10',  border: 'border-purple-500/20' },
}

function MacroRing({ grams, totalCal, macroKey }) {
  const cfg = MACRO_CONFIG[macroKey]
  const pct = cfg.calPerG > 0 ? Math.min((grams * cfg.calPerG) / totalCal, 1) : Math.min(grams / 50, 1)
  const size = 76
  const stroke = 6
  const r = (size - stroke) / 2
  const circ = r * 2 * Math.PI
  const offset = circ - pct * circ

  return (
    <div className="flex flex-col items-center gap-1.5">
      <div className="relative" style={{ width: size, height: size }}>
        <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }}>
          <circle cx={size/2} cy={size/2} r={r} fill="none" stroke="#1f2937" strokeWidth={stroke} />
          <motion.circle
            cx={size/2} cy={size/2} r={r}
            fill="none" stroke={cfg.color} strokeWidth={stroke} strokeLinecap="round"
            strokeDasharray={circ}
            initial={{ strokeDashoffset: circ }}
            animate={{ strokeDashoffset: offset }}
            transition={{ duration: 1.2, delay: 0.4, ease: 'easeOut' }}
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-white font-bold text-xs">{grams}g</span>
        </div>
      </div>
      <div className="text-center">
        <div className="text-gray-300 text-xs font-semibold" style={{ color: cfg.color }}>{cfg.label}</div>
        {cfg.calPerG > 0 && (
          <div className="text-gray-600 text-xs">{Math.round(pct * 100)}% of cal</div>
        )}
      </div>
    </div>
  )
}

function MealCard({ comida, isOpen, onToggle }) {
  const style = MEAL_STYLE[comida.momento] || MEAL_STYLE.snack

  return (
    <div className={`rounded-2xl border overflow-hidden transition-colors ${isOpen ? style.border + ' ' + style.bg.replace('/10', '/5') : 'border-gray-800 bg-gray-900'}`}>
      <button onClick={onToggle} className="w-full flex items-center gap-4 p-4 text-left">
        <span className="text-2xl">{style.icon}</span>
        <div className="flex-1 min-w-0">
          <div className={`text-xs font-bold uppercase tracking-wider ${style.accent}`}>{comida.momento}</div>
          <div className="text-white font-semibold truncate">{comida.nombre}</div>
          <div className="text-gray-500 text-xs mt-0.5">
            {comida.receta.calorias} kcal · {comida.receta.proteinas_g}g protein · {comida.receta.tiempo_min} min
          </div>
        </div>
        <motion.span
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.2 }}
          className="text-gray-600 flex-shrink-0"
        >
          ▾
        </motion.span>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden"
          >
            <div className="px-4 pb-4 pt-1 border-t border-gray-800 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <h4 className="text-gray-500 text-xs font-semibold uppercase mb-2">Ingredients</h4>
                  <ul className="space-y-1">
                    {comida.receta.ingredientes.map((ing, i) => (
                      <li key={i} className="text-gray-300 text-sm flex gap-2">
                        <span className="text-gray-600 flex-shrink-0">·</span>
                        {ing}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="text-gray-500 text-xs font-semibold uppercase mb-2">Macros</h4>
                  <div className="space-y-1.5 text-sm">
                    {[
                      { l: 'Protein', v: comida.receta.proteinas_g,     c: 'text-emerald-400' },
                      { l: 'Carbs',   v: comida.receta.carbohidratos_g, c: 'text-sky-400'     },
                      { l: 'Fats',    v: comida.receta.grasas_g,        c: 'text-amber-400'   },
                    ].map(m => (
                      <div key={m.l} className="flex justify-between">
                        <span className="text-gray-400">{m.l}</span>
                        <span className={`font-bold ${m.c}`}>{m.v}g</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              <div>
                <h4 className="text-gray-500 text-xs font-semibold uppercase mb-2">Instructions</h4>
                <p className="text-gray-300 text-sm leading-relaxed">{comida.receta.instrucciones}</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default function Results({ plan, onReset }) {
  const [activeDay, setActiveDay] = useState(0)
  const [openMeal, setOpenMeal]   = useState(null)
  const [checked, setChecked]     = useState({})
  const [showReasoning, setShowReasoning] = useState(false)

  const m   = plan.macros_diarios
  const day = plan.dias[activeDay]
  const checkedCount = Object.values(checked).filter(Boolean).length

  return (
    <div className="min-h-screen bg-gray-950 pb-24">

      {/* Header */}
      <div className="sticky top-0 z-40 bg-gray-950/80 backdrop-blur border-b border-gray-800">
        <div className="max-w-2xl mx-auto px-6 py-4 flex justify-between items-center">
          <div>
            <span className="text-emerald-400 text-xs font-bold tracking-widest uppercase">NutriPerf</span>
            <h1 className="text-white font-bold text-base leading-tight">{plan.nombre_plan}</h1>
          </div>
          <button
            onClick={onReset}
            className="text-sm text-gray-500 hover:text-white border border-gray-700 hover:border-gray-500 px-3 py-1.5 rounded-lg transition-colors"
          >
            New plan
          </button>
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-6 pt-8 space-y-10">

        {/* ── MACROS ── */}
        <motion.section initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}>
          <h2 className="text-xl font-bold text-white mb-4">Daily macros</h2>
          <div className="bg-gray-900 rounded-2xl border border-gray-800 p-6">

            {/* Calories */}
            <div className="text-center mb-6">
              <motion.p
                className="text-5xl font-black text-emerald-400"
                initial={{ opacity: 0, scale: 0.7 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
              >
                {m.calorias.toLocaleString()}
              </motion.p>
              <p className="text-gray-400 font-medium mt-1">calories per day</p>
            </div>

            {/* Rings */}
            <div className="flex justify-around">
              {Object.keys(MACRO_CONFIG).map(key => (
                <MacroRing key={key} grams={m[key]} totalCal={m.calorias} macroKey={key} />
              ))}
            </div>

            {/* Hydration */}
            <div className="mt-5 bg-gray-800 rounded-xl px-4 py-3 flex items-center gap-3">
              <span className="text-2xl">💧</span>
              <div>
                <p className="text-white font-semibold">{(m.agua_ml / 1000).toFixed(1)} L water / day</p>
                <p className="text-gray-500 text-xs mt-0.5">{plan.hidratacion}</p>
              </div>
            </div>

            {/* Reasoning */}
            <button
              onClick={() => setShowReasoning(v => !v)}
              className="mt-4 text-gray-600 hover:text-gray-400 text-sm transition-colors w-full text-left"
            >
              {showReasoning ? '▴' : '▾'} How were these calculated?
            </button>
            <AnimatePresence>
              {showReasoning && (
                <motion.p
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="text-gray-400 text-sm mt-2 leading-relaxed overflow-hidden"
                >
                  {m.razonamiento}
                </motion.p>
              )}
            </AnimatePresence>
          </div>
        </motion.section>

        {/* ── MEAL PLAN ── */}
        <motion.section initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
          <h2 className="text-xl font-bold text-white mb-4">7-day meal plan</h2>

          {/* Day tabs */}
          <div className="flex gap-2 overflow-x-auto pb-2 no-scrollbar">
            {plan.dias.map((dia, i) => (
              <button
                key={i}
                onClick={() => { setActiveDay(i); setOpenMeal(null) }}
                className={`flex-shrink-0 px-3 py-2 rounded-xl border text-sm font-semibold transition-all min-w-[56px] ${
                  activeDay === i
                    ? 'bg-emerald-500/20 border-emerald-500 text-emerald-400'
                    : 'bg-gray-900 border-gray-800 text-gray-500 hover:text-gray-300 hover:border-gray-700'
                }`}
              >
                <div>{dia.dia.slice(0, 3)}</div>
                <div className="text-xs mt-0.5">{dia.es_dia_entreno ? '💪' : '😴'}</div>
              </button>
            ))}
          </div>

          {/* Day header */}
          <div className="flex justify-between items-center text-sm my-3">
            <span className="text-gray-400">
              {day.es_dia_entreno ? '💪 Training day' : '😴 Rest day'} — {day.dia}
            </span>
            <span className="text-gray-500">{day.calorias_totales} kcal</span>
          </div>

          {/* Meals */}
          <div className="space-y-3">
            {day.comidas.map((comida, i) => (
              <motion.div
                key={`${activeDay}-${i}`}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.06 }}
              >
                <MealCard
                  comida={comida}
                  isOpen={openMeal === i}
                  onToggle={() => setOpenMeal(openMeal === i ? null : i)}
                />
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* ── SHOPPING LIST ── */}
        <motion.section initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-bold text-white">Shopping list</h2>
            <span className="text-sm text-gray-500">{checkedCount}/{plan.lista_compra.length} items</span>
          </div>

          <div className="bg-gray-900 rounded-2xl border border-gray-800 divide-y divide-gray-800 overflow-hidden">
            {plan.lista_compra.map((item, i) => (
              <label key={i} className="flex items-center gap-3 px-4 py-3 cursor-pointer hover:bg-gray-800/50 transition-colors">
                <input
                  type="checkbox"
                  checked={!!checked[i]}
                  onChange={() => setChecked(p => ({ ...p, [i]: !p[i] }))}
                  className="w-4 h-4 accent-emerald-400 rounded"
                />
                <span className={`text-sm transition-colors ${checked[i] ? 'line-through text-gray-600' : 'text-gray-300'}`}>
                  {item}
                </span>
              </label>
            ))}
          </div>

          {checkedCount === plan.lista_compra.length && plan.lista_compra.length > 0 && (
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center text-emerald-400 text-sm mt-3">
              ✓ All items checked — you're ready to cook!
            </motion.p>
          )}
        </motion.section>

        {/* ── WORKOUT NUTRITION ── */}
        <motion.section initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
          <h2 className="text-xl font-bold text-white mb-4">Workout nutrition</h2>
          <div className="space-y-3">
            <div className="bg-amber-500/10 border border-amber-500/20 rounded-2xl p-4 flex gap-3">
              <span className="text-2xl flex-shrink-0">⚡</span>
              <div>
                <p className="text-amber-400 font-semibold mb-1">Pre-workout</p>
                <p className="text-gray-300 text-sm leading-relaxed">{plan.consejo_pre_entreno}</p>
              </div>
            </div>
            <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-2xl p-4 flex gap-3">
              <span className="text-2xl flex-shrink-0">🔄</span>
              <div>
                <p className="text-emerald-400 font-semibold mb-1">Post-workout</p>
                <p className="text-gray-300 text-sm leading-relaxed">{plan.consejo_post_entreno}</p>
              </div>
            </div>
          </div>
        </motion.section>

        {/* ── SUPPLEMENTS ── */}
        {plan.suplementos_recomendados?.length > 0 && (
          <motion.section initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
            <h2 className="text-xl font-bold text-white mb-4">Recommended supplements</h2>
            <div className="space-y-2">
              {plan.suplementos_recomendados.map((s, i) => (
                <div key={i} className="bg-gray-900 border border-gray-800 rounded-xl px-4 py-3 flex gap-3 items-start">
                  <span className="text-lg flex-shrink-0">💊</span>
                  <p className="text-gray-300 text-sm">{s}</p>
                </div>
              ))}
            </div>
          </motion.section>
        )}

      </div>
    </div>
  )
}
