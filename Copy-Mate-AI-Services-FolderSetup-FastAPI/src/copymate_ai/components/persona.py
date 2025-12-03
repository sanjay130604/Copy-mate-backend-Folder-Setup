import uuid

DEFAULT_PERSONA = {
    "id": "default",
    "name": "Default Persona",
    "audience_type": "General",
    "tone": "Neutral",
    "pain_points": ["Lack of engagement", "Low conversion"],
    "goals": ["Increase engagement", "Boost conversion"],
    "keywords": ["default", "generic"]
}

personas = {"default": DEFAULT_PERSONA.copy()}

def save_persona(persona_data: dict):
    persona_id = str(uuid.uuid4())
    persona = {**persona_data, "id": persona_id}
    personas[persona_id] = persona
    return persona

def read_persona(persona_id: str = "default"):
    return personas.get(persona_id, DEFAULT_PERSONA)
