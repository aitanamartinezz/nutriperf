import sys
import os

sys.path.append(os.path.dirname(__file__))

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from models import UserProfile, PlanNutricional
from nutrition import generar_nutriperf

app = FastAPI(title="NutriPerf API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173"],
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.post("/generate", response_model=PlanNutricional)
async def generate_plan(profile: UserProfile):
    try:
        plan = generar_nutriperf(profile.model_dump())
        return plan
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@app.get("/health")
async def health():
    return {"status": "ok"}
