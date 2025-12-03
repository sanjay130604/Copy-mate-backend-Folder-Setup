import os
from dotenv import load_dotenv
import google.generativeai as genai

load_dotenv()
genai.configure(api_key=os.getenv("GEMINI_API_KEY"))

def explain_copy(text: str):
    if not text:
        raise ValueError("No copy text provided for explanation.")
    model = genai.GenerativeModel("models/gemini-2.5-flash")
    prompt = f"Explain in simple terms why the following marketing copy might work well:\n\n{text}"
    response = model.generate_content(prompt)
    return {"explanation": getattr(response, "text", "").strip()}
