from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from typing import Optional, Dict

from src.copymate_ai.components.copy import generate_copy, generate_variants, refine_slogans
from src.copymate_ai.components.framework import get_framework_template
from src.copymate_ai.components.feedback import analyze_feedback
router = APIRouter()

class GenerateExtendedRequest(BaseModel):
    product_name: str
    target_audience: str
    framework: str
    format: str
    tone: Optional[str] = "Neutral"
    extras: Optional[Dict] = {}

class VariantRequest(BaseModel):
    product_name: str
    target_audience: str
    tone: str = "Neutral"
    num_variants: int = 3

class RefineRequest(BaseModel):
    slogans: list
    feedback: str

@router.post("/generate")
def generate(data: GenerateExtendedRequest):
    try:
        if not get_framework_template(data.framework):
            raise HTTPException(status_code=400, detail=f"Invalid framework: {data.framework}")
        result = generate_copy(data)
        return {
            "copy": result["copy"],
            "rationale": result["rationale"],
            "framework": data.framework,
            "format": data.format,
            "tone": data.tone,
            "extras": data.extras
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.post("/suggestions")
def suggestions(data: VariantRequest):
    try:
        result = generate_variants(data.product_name, data.target_audience, data.tone, data.num_variants)
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.post("/refine")
def refine(data: RefineRequest):
    try:
        result = refine_slogans(data.slogans, data.feedback)
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.post("/feedback/analyze")
def analyze_feedback_endpoint(data: dict):
    """
    Analyze feedback on a generated copy, provide improvement suggestions, and return an improved version.
    """
    try:
        copy_text = data.get("copy_text")
        feedback_text = data.get("feedback_text")
        scores = data.get("scores", {})

        if not copy_text or not feedback_text:
            raise HTTPException(status_code=400, detail="Missing 'copy_text' or 'feedback_text'")

        return analyze_feedback(copy_text, feedback_text, scores)

    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Feedback analysis failed: {e}")
