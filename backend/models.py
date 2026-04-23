from pydantic import BaseModel, Field
from typing import List, Optional


class UserProfile(BaseModel):
    name: str = "Athlete"
    age: int
    gender: str
    height_cm: int
    weight_kg: float
    sports: List[str]
    training_days: int
    session_duration_min: int
    fitness_level: str
    goal: str
    dietary_restrictions: List[str] = []
    allergies: str = ""
    disliked_foods: str = ""
    cooking_time: str = "moderate"  # quick (<20 min), moderate (<45 min), any


class Macros(BaseModel):
    calorias: int
    proteinas_g: int
    carbohidratos_g: int
    grasas_g: int
    fibra_g: int
    agua_ml: int
    razonamiento: str


class Receta(BaseModel):
    nombre: str
    ingredientes: List[str]
    instrucciones: str
    tiempo_min: int
    calorias: int
    proteinas_g: int
    carbohidratos_g: int
    grasas_g: int


class Comida(BaseModel):
    momento: str
    nombre: str
    receta: Receta


class DiaPlan(BaseModel):
    dia: str
    es_dia_entreno: bool
    comidas: List[Comida]
    calorias_totales: int


class PlanNutricional(BaseModel):
    nombre_plan: str
    objetivo: str
    macros_diarios: Macros
    dias: List[DiaPlan]
    lista_compra: List[str]
    consejo_pre_entreno: str
    consejo_post_entreno: str
    hidratacion: str
    suplementos_recomendados: List[str]
