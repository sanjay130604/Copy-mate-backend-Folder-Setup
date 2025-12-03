from src.copymate_ai.components.framework import get_framework_template
from src.copymate_ai.components.persona import read_persona
from src.copymate_ai.components.brand import read_brand

def generate_copy(data):
    try:
        persona = read_persona(getattr(data, "persona_id", "default"))
        brand = read_brand(getattr(data, "brand_id", "default"))

        product = data.product_name
        audience = data.target_audience
        format_type = data.format
        framework_name = data.framework.upper()
        tone = persona.get("tone", "Neutral")
        brand_name = brand.get("brand_name", "Default Brand")

        framework = get_framework_template(data.framework)
        if not framework:
            raise ValueError(f"Framework '{data.framework}' not found.")

        if framework_name == "AIDA":
            copy_text = f"Experience the {product} by {brand_name}, crafted for {audience}. It offers innovation, style, and performance all in one."
        elif framework_name == "PAS":
            copy_text = f"{audience}, are you struggling to find the perfect {product}? The {product} by {brand_name} solves this problem with effortless performance and sleek design."
        else:
            copy_text = f"{product} by {brand_name} — designed for {audience} with {tone} tone."

        if format_type.lower() == "email":
            copy_text = f"Subject: Discover the new {product} by {brand_name}\n\nDear {audience},\n\n{copy_text}\n\nCheers,\nThe {brand_name} Team"
        elif format_type.lower() == "social media ad":
            copy_text = f"{copy_text}\n\n#Innovation #Tech #Launch #Marketing #Brand"

        rationale = f"Generated using {framework_name} framework with tone '{tone}' for {format_type} format."

        return {
            "copy": copy_text.strip(),
            "rationale": rationale
        }

    except Exception as e:
        raise ValueError(f"Copy generation failed: {e}")


def generate_feedback(copy_text: str, persona_id: str, brand_id: str):
    """Generate constructive feedback for a marketing copy."""
    try:
        persona = read_persona(persona_id)
        brand = read_brand(brand_id)

        model = genai.GenerativeModel("models/gemini-2.0-flash")
        prompt = f"""
You are a professional marketing reviewer.
Evaluate the following marketing copy for tone, persona alignment, and conversion effectiveness.

Persona: {persona.get("description", "Generic professional persona")}
Brand: {brand.get("brand_name", "Unnamed Brand")}
Tone: {persona.get("tone", "Neutral")}

Copy to Review:
{copy_text}

Provide:
1. **Tone Fit:** Is the tone appropriate for the persona and brand?
2. **Clarity & Persuasiveness:** Rate on a scale of 1–10.
3. **Suggestions for Improvement:** Short, actionable feedback.
4. **Conversion Potential:** Low / Medium / High.
"""

        response = model.generate_content(prompt)
        feedback_text = getattr(response, "text", "").strip() or str(response).strip()

        return {"feedback": feedback_text}

    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Feedback generation failed: {e}")
  