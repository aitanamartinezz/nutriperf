import json
import os
from groq import Groq
from dotenv import load_dotenv
from models import Macros, PlanNutricional, UserProfile
from prompts import SYSTEM_NUTRICIONISTA, PROMPT_MACROS, PROMPT_PLAN, COOKING_TIME_MAP

load_dotenv(dotenv_path=os.path.join(os.path.dirname(__file__), '..', '.env'))

client = Groq(api_key=os.getenv("GROQ_API_KEY"))
MODEL = "llama-3.3-70b-versatile"


def _llamar_llm(prompt: str, modelo_pydantic):
    response = client.chat.completions.create(
        model=MODEL,
        messages=[
            {"role": "system", "content": SYSTEM_NUTRICIONISTA},
            {"role": "user", "content": prompt},
        ],
        response_format={"type": "json_object"},
        temperature=0.3,
        max_tokens=8000,
    )
    raw = response.choices[0].message.content
    data = json.loads(raw)
    return modelo_pydantic(**data)


def generar_nutriperf(perfil: dict) -> PlanNutricional:
    sports_str      = ", ".join(perfil.get("sports", []))          or "General fitness"
    dietary_str     = ", ".join(perfil.get("dietary_restrictions", [])) or "None"
    allergies_str   = perfil.get("allergies", "")                  or "None"
    disliked_str    = perfil.get("disliked_foods", "")             or "None"
    cooking_time    = perfil.get("cooking_time", "moderate")
    cooking_time_str = COOKING_TIME_MAP.get(cooking_time, COOKING_TIME_MAP["moderate"])

    perfil_fmt = {
        **perfil,
        "sports":               sports_str,
        "dietary_restrictions": dietary_str,
        "allergies":            allergies_str,
        "disliked_foods":       disliked_str,
        "cooking_time":         cooking_time_str,
    }

    print("🧮 Step 1/2: Calculating macros...")
    macros = _llamar_llm(PROMPT_MACROS.format(**perfil_fmt), Macros)

    print("📋 Step 2/2: Generating weekly plan...")
    plan = _llamar_llm(
        PROMPT_PLAN.format(
            macros=macros.model_dump_json(),
            sports=sports_str,
            goal=perfil_fmt["goal"],
            fitness_level=perfil_fmt["fitness_level"],
            dietary_restrictions=dietary_str,
            allergies=allergies_str,
            disliked_foods=disliked_str,
            cooking_time=cooking_time_str,
        ),
        PlanNutricional,
    )
    return plan
