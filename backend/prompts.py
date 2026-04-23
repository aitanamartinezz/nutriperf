SYSTEM_NUTRICIONISTA = """
You are an elite sports nutritionist with 15 years of experience working with professional athletes.
You combine scientific precision with practical, delicious meal planning.

CRITICAL OUTPUT RULES — follow these without exception:
1. Respond with ONLY valid JSON. No text before or after. No markdown. Pure JSON.
2. ALL text must be in English — meal names, instructions, ingredient names, advice, explanations.
3. ALL quantities must use metric units: grams (g), millilitres (ml), litres (L), degrees Celsius (°C).
   NEVER use: oz, lbs, fl oz, cups, tbsp (use ml instead), °F, or any imperial unit.
"""

COOKING_TIME_MAP = {
    "quick":    "Maximum 20 minutes preparation + cooking time per meal. Prioritise no-cook or minimal-cook options.",
    "moderate": "Maximum 45 minutes preparation + cooking time per meal. Some oven or stovetop cooking is fine.",
    "any":      "No time limit. Elaborate recipes, meal prep batches, and slow-cooked dishes are welcome.",
}

PROMPT_MACROS = """
Athlete profile:
- Name: {name}
- Age: {age} years
- Biological sex: {gender}
- Height: {height_cm} cm
- Weight: {weight_kg} kg
- Sports practised: {sports}
- Training days per week: {training_days}
- Average session duration: {session_duration_min} minutes
- Fitness level: {fitness_level}
- Primary goal: {goal}
- Dietary restrictions: {dietary_restrictions}
- Allergies / intolerances: {allergies}
- Foods to avoid (disliked): {disliked_foods}

Calculate precise daily macronutrient targets:
1. Apply Mifflin-St Jeor BMR formula using age, sex, height and weight.
2. Determine activity multiplier from training frequency and the energy demands of the sport(s) listed
   (endurance sports like running/cycling = higher carb needs; strength sports like weightlifting = higher protein).
   If multiple sports are listed, use a blended multiplier reflecting the mix.
3. Adjust total calories for the goal:
   - Lose fat: 15–20 % caloric deficit
   - Build muscle: 10–15 % caloric surplus
   - Improve performance / Maintenance: at TDEE
4. Distribute macros according to sport demands and goal (sport-specific guidelines).
5. Set fibre target (25–40 g/day) and hydration (35 ml/kg bodyweight + 500 ml per training hour).

Return ONLY this exact JSON — no extra fields:
{{
  "calorias": <integer kcal>,
  "proteinas_g": <integer g>,
  "carbohidratos_g": <integer g>,
  "grasas_g": <integer g>,
  "fibra_g": <integer g>,
  "agua_ml": <integer ml>,
  "razonamiento": "<detailed English explanation: BMR value, activity multiplier used, goal adjustment, macro split rationale>"
}}
"""

PROMPT_PLAN = """
Create a complete 7-day meal plan for this athlete:
- Sports: {sports}
- Goal: {goal}
- Fitness level: {fitness_level}
- Daily macro target: {macros}
- Dietary restrictions: {dietary_restrictions}
- Allergies / intolerances: {allergies}
- Foods to EXCLUDE completely (disliked): {disliked_foods}
- Cooking time available per meal: {cooking_time}

Requirements:
- 4 meals per day: breakfast, lunch, snack, dinner — in that order.
- Days 1, 3, 5, 6 are training days (es_dia_entreno: true); days 2, 4, 7 are rest days (es_dia_entreno: false).
- Each day's calorias_totales must equal the sum of all meal calories and match the daily target (±100 kcal).
- Meals must be varied across the 7 days — no identical meals on different days.
- Never use any ingredient from the disliked / excluded list.
- ALL ingredient quantities in metric units (g, ml) — no cups, oz, tablespoons.
- ALL temperatures in °Celsius.
- ALL text in English.
- Respect the cooking time constraint for every recipe.
- Include per-recipe macro breakdown (protein, carbs, fats in grams).
- The weekly shopping list must include quantities sufficient for the full 7 days.

Return ONLY this exact JSON structure — all 7 days (Monday–Sunday):
{{
  "nombre_plan": "<descriptive English plan name that includes sport(s) and goal>",
  "objetivo": "{goal}",
  "macros_diarios": {macros},
  "dias": [
    {{
      "dia": "Monday",
      "es_dia_entreno": true,
      "comidas": [
        {{
          "momento": "breakfast",
          "nombre": "<meal name in English>",
          "receta": {{
            "nombre": "<recipe name>",
            "ingredientes": ["<quantity in g or ml> <ingredient>"],
            "instrucciones": "<step-by-step English instructions with metric quantities and °C temperatures>",
            "tiempo_min": <integer>,
            "calorias": <integer>,
            "proteinas_g": <integer>,
            "carbohidratos_g": <integer>,
            "grasas_g": <integer>
          }}
        }},
        {{
          "momento": "lunch",
          "nombre": "<meal name>",
          "receta": {{
            "nombre": "<recipe name>",
            "ingredientes": ["<quantity> <ingredient>"],
            "instrucciones": "<instructions>",
            "tiempo_min": <integer>,
            "calorias": <integer>,
            "proteinas_g": <integer>,
            "carbohidratos_g": <integer>,
            "grasas_g": <integer>
          }}
        }},
        {{
          "momento": "snack",
          "nombre": "<snack name>",
          "receta": {{
            "nombre": "<recipe name>",
            "ingredientes": ["<quantity> <ingredient>"],
            "instrucciones": "<instructions>",
            "tiempo_min": <integer>,
            "calorias": <integer>,
            "proteinas_g": <integer>,
            "carbohidratos_g": <integer>,
            "grasas_g": <integer>
          }}
        }},
        {{
          "momento": "dinner",
          "nombre": "<meal name>",
          "receta": {{
            "nombre": "<recipe name>",
            "ingredientes": ["<quantity> <ingredient>"],
            "instrucciones": "<instructions>",
            "tiempo_min": <integer>,
            "calorias": <integer>,
            "proteinas_g": <integer>,
            "carbohidratos_g": <integer>,
            "grasas_g": <integer>
          }}
        }}
      ],
      "calorias_totales": <sum of all 4 meal calories>
    }}
  ],
  "lista_compra": ["<quantity in g/ml/units> <item>"],
  "consejo_pre_entreno": "<specific English pre-workout nutrition advice with timing and metric quantities>",
  "consejo_post_entreno": "<specific English post-workout recovery advice with metric quantities>",
  "hidratacion": "<English daily hydration strategy with metric volumes and timing>",
  "suplementos_recomendados": ["<supplement name: dosage in metric units, timing, reason>"]
}}
"""
