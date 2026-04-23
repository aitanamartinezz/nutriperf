# 🥗 NutriPerf — AI-Powered Sports Nutrition Planner

> A full-stack application that generates fully personalised weekly meal plans for athletes using structured LLM outputs, prompt chaining and Pydantic validation.

---

## What it does

Fill in a short questionnaire about your sport(s), body, and goals. NutriPerf uses a two-step LLM pipeline to generate:

| Output | Details |
|--------|---------|
| 📊 **Personalised macros** | Calories, protein, carbs, fats, fibre and hydration — calculated with the Mifflin-St Jeor formula |
| 🗓️ **7-day meal plan** | 4 meals/day with full recipes, ingredients (in grams/ml) and step-by-step instructions |
| 🛒 **Shopping list** | All ingredients with quantities for the full week |
| ⚡ **Workout nutrition** | Pre and post-workout advice specific to your sport |
| 💊 **Supplements** | Evidence-based recommendations with dosage and timing |

Every output is in **English** and **metric units (g, ml, L, °C)** — no imperial measurements anywhere.

---

## AI Concepts Demonstrated

This project is a practical showcase of five core LLM engineering techniques:

### 1 · Structured Outputs

The LLM is forced to return valid, machine-readable JSON by using Groq's `response_format: { type: "json_object" }` parameter. This eliminates free-text responses entirely and makes the output directly consumable by the application.

```python
response = client.chat.completions.create(
    model=MODEL,
    messages=[...],
    response_format={"type": "json_object"},  # enforces JSON
    temperature=0.3,
)
```

### 2 · Pydantic Validation

Every JSON response is parsed and validated by a Pydantic v2 model before it touches the frontend. If the LLM hallucinates a field or uses the wrong type, Pydantic raises a `ValidationError` immediately — the API never returns corrupt data.

```python
class Macros(BaseModel):
    calorias: int
    proteinas_g: int
    carbohidratos_g: int
    grasas_g: int
    fibra_g: int
    agua_ml: int
    razonamiento: str          # LLM must explain its reasoning
```

### 3 · Prompt Chaining

Instead of asking the LLM to solve everything in one shot (which produces lower-quality outputs), the problem is broken into two focused, sequential prompts where **the output of step 1 feeds directly into step 2**:

```
Step 1 — Macro calculation
  Input : athlete profile (sport, weight, goal, restrictions…)
  Output: validated Macros object (calories, protein, carbs, fats…)
           ↓
Step 2 — Meal plan generation
  Input : athlete profile + Step 1 macros
  Output: validated PlanNutricional (7 days × 4 meals, shopping list…)
```

Each prompt is smaller, more focused, and produces more accurate results than a single mega-prompt.

### 4 · Chain of Thought Prompting

The macro prompt explicitly instructs the LLM to reason step by step before producing the final numbers. This dramatically improves calculation accuracy:

```
Calculate precise daily macronutrient targets:
1. Apply Mifflin-St Jeor BMR formula using age, sex, height and weight.
2. Determine activity multiplier from training frequency and sport demands.
   If multiple sports are listed, use a blended multiplier.
3. Adjust calories for goal: fat loss = 15–20% deficit / muscle gain = 10–15% surplus.
4. Distribute macros according to sport demands and goal.
5. Set fibre target (25–40 g/day) and hydration (35 ml/kg + 500 ml/training hour).
```

The model is required to include its reasoning in the `razonamiento` field, making outputs auditable.

### 5 · System Prompting & Hard Constraints

The system prompt defines the LLM's role and enforces non-negotiable output constraints — language, unit system, and format — that apply to every single call:

```python
SYSTEM_NUTRICIONISTA = """
You are an elite sports nutritionist with 15 years of experience.

CRITICAL OUTPUT RULES:
1. Respond with ONLY valid JSON. No text before or after.
2. ALL text must be in English.
3. ALL quantities must use metric units: g, ml, L, °C.
   NEVER use: oz, lbs, fl oz, cups, tbsp, °F.
"""
```

---

## Architecture

```
┌─────────────────────────────────────────────────────────┐
│  Browser  (React + Vite + Framer Motion + Tailwind)      │
│                                                          │
│  Step 1: Welcome                                         │
│  Step 2: Personal info  (age, gender, height, weight)    │
│  Step 3: Sport(s)       (multi-select, up to 3)          │
│  Step 4: Goal           (fat loss / muscle / perf / maint│
│  Step 5: Diet & kitchen (restrictions, dislikes, time)   │
│  Step 6: Review → POST /generate                         │
│                         │                                │
│  Results page           │                                │
│  ├── Macro rings (SVG)  │                                │
│  ├── 7-day meal plan    │                                │
│  ├── Shopping checklist │                                │
│  └── Workout nutrition  │                                │
└─────────────────────────┼───────────────────────────────┘
                          │ JSON (UserProfile)
                          ▼
┌─────────────────────────────────────────────────────────┐
│  FastAPI backend  (Python)                               │
│                                                          │
│  POST /generate                                          │
│    │                                                     │
│    ├── 1. Pydantic validates incoming UserProfile        │
│    ├── 2. Prompt Chain Step 1 → Groq → Macros            │
│    ├── 3. Pydantic validates Macros                      │
│    ├── 4. Prompt Chain Step 2 → Groq → PlanNutricional   │
│    └── 5. Pydantic validates plan → return to frontend   │
└────────────────────────────┬────────────────────────────┘
                             │ GROQ_API_KEY
                             ▼
                    ┌────────────────┐
                    │  Groq API      │
                    │  Llama 3.3 70b │
                    └────────────────┘
```

---

## Tech Stack

| Layer | Technology | Why |
|-------|-----------|-----|
| LLM | Groq — Llama 3.3 70b Versatile | Free tier, extremely fast inference |
| Backend | FastAPI + Uvicorn | Async, auto-generates OpenAPI docs |
| Validation | Pydantic v2 | Strict runtime type checking |
| Frontend | React 18 + Vite | Fast HMR, modern tooling |
| Animations | Framer Motion | Smooth slide transitions |
| Styling | Tailwind CSS v3 | Utility-first, dark theme |
| Environment | python-dotenv | Keeps secrets out of code |

---

## Getting Started

### Prerequisites

- Python 3.10+
- Node.js 18+
- A free Groq API key → [console.groq.com](https://console.groq.com)

### 1. Clone the repo

```bash
git clone https://github.com/YOUR_USERNAME/nutriperf.git
cd nutriperf
```

### 2. Set up the backend

```bash
cd backend
python -m venv .venv

# Windows
.venv\Scripts\activate
# macOS / Linux
source .venv/bin/activate

pip install -r requirements.txt
```

### 3. Add your API key

Create a `.env` file in the project root:

```bash
# nutriperf/.env
GROQ_API_KEY=your_key_here
```

### 4. Start the backend

```bash
# from the backend/ folder, with .venv active
uvicorn main:app --reload
# → http://localhost:8000
# → http://localhost:8000/docs  (auto-generated API docs)
```

### 5. Set up and start the frontend

```bash
cd ../frontend
npm install
npm run dev
# → http://localhost:5173
```

Open [http://localhost:5173](http://localhost:5173) and go through the questionnaire.

---

## Project Structure

```
nutriperf/
├── .env                        # API keys — never committed
├── .gitignore
├── README.md
│
├── backend/
│   ├── main.py                 # FastAPI app, CORS, /generate endpoint
│   ├── models.py               # Pydantic models (UserProfile, Macros, PlanNutricional…)
│   ├── prompts.py              # All LLM prompts with explicit JSON templates
│   ├── nutrition.py            # Two-step prompt chain orchestration
│   └── requirements.txt
│
└── frontend/
    ├── index.html
    ├── vite.config.js
    ├── tailwind.config.js
    └── src/
        ├── App.jsx             # Root state, API call, view switching
        ├── index.css           # Tailwind + custom range/scrollbar styles
        ├── main.jsx
        ├── components/
        │   ├── Questionnaire.jsx   # Step manager, slide animation, progress bar
        │   └── Results.jsx         # Full results dashboard
        └── steps/
            ├── StepWelcome.jsx     # Hero screen
            ├── StepPersonal.jsx    # Age, gender, height, weight, BMI indicator
            ├── StepSport.jsx       # Multi-select sports (up to 3), training days, level
            ├── StepGoal.jsx        # Goal selection cards
            ├── StepDiet.jsx        # Restrictions, allergies, disliked foods, cooking time
            └── StepReview.jsx      # Summary + generate button
```

---

## Questionnaire Flow

```
Welcome → Personal → Sport(s) → Goal → Diet & Kitchen → Review → Results
```

Each step slides left/right using Framer Motion's `AnimatePresence`. The progress bar at the top fills proportionally to the current step.

### Notable UX decisions

- **Multi-sport**: users can select up to 3 sports. The prompt then blends their energy demands (e.g. cycling + gym = higher carbs + high protein).
- **Disliked foods**: a free-text field whose contents are injected directly into the prompt as hard constraints. The LLM is instructed to never include them.
- **Cooking time**: three tiers (Quick < 20 min / Moderate < 45 min / No limit) that change the recipe complexity requested from the LLM.
- **BMI indicator**: calculated client-side in real time as the user adjusts height and weight sliders.

---

## Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| `GROQ_API_KEY` | ✅ | Your Groq API key from console.groq.com |

---

## Future Improvements

- [ ] Export full plan as PDF
- [ ] Calorie cycling (higher calories on training days, lower on rest days)
- [ ] Connect to a real food database (Open Food Facts, USDA FoodData Central)
- [ ] Progress tracking over multiple weeks
- [ ] Multi-language support
- [ ] User accounts and saved plans

---

## License

MIT
