# # # from textblob import TextBlob

# # # def analyze_feedback(copy_text: str, feedback_text: str, scores: dict = None):
# # #     """
# # #     Analyze feedback on a generated copy and suggest improvements.

# # #     Args:
# # #         copy_text (str): The marketing copy generated earlier.
# # #         feedback_text (str): User's qualitative feedback.
# # #         scores (dict): Optional feedback metrics like tone, persona fit, etc.

# # #     Returns:
# # #         dict: Feedback summary, suggestions, and improved copy.
# # #     """

# # #     sentiment = TextBlob(copy_text).sentiment.polarity
# # #     feedback_sentiment = TextBlob(feedback_text).sentiment.polarity

# # #     tone_desc = (
# # #         "Positive" if sentiment > 0.2 else
# # #         "Negative" if sentiment < -0.2 else
# # #         "Neutral"
# # #     )

# # #     summary = f"Feedback suggests the need for adjustments in tone or clarity. Current tone: {tone_desc}."
  
# # #     suggestions = []
# # #     if "professional" in feedback_text.lower():
# # #         suggestions.append("Make the language more formal and authoritative.")
# # #     if "friendly" in feedback_text.lower():
# # #         suggestions.append("Add a conversational, approachable tone.")
# # #     if "shorter" in feedback_text.lower():
# # #         suggestions.append("Condense the message and remove filler words.")
# # #     if "creative" in feedback_text.lower():
# # #         suggestions.append("Use more imaginative or vivid expressions.")
# # #     if not suggestions:
# # #         suggestions.append("Incorporate the feedback to better align with persona tone and brand intent.")

# # #     refined_copy = copy_text
# # #     if "pushy" in feedback_text.lower() or "salesy" in feedback_text.lower():
# # #         refined_copy = copy_text.replace("!", ".").replace("Boost", "Enhance").replace("Buy", "Explore")

# # #     response = {
# # #         "summary": summary,
# # #         "suggestions": " ".join(suggestions),
# # #         "refined_copy": refined_copy,
# # #         "scores": scores or {},
# # #     }

# # #     return response

# # from textblob import TextBlob

# # def analyze_feedback(copy_text, feedback_text, scores):
# #     sentiment = TextBlob(copy_text).sentiment.polarity
# #     tone = "Positive" if sentiment > 0.2 else "Negative" if sentiment < -0.2 else "Neutral"

# #     summary = f"Copy tone detected: {tone}. Feedback indicates improvement areas."

# #     suggestions = []
# #     low = feedback_text.lower()

# #     if "short" in low:
# #         suggestions.append("Make the content more concise.")
# #     if "creative" in low:
# #         suggestions.append("Add more creative or vivid language.")
# #     if "friendly" in low:
# #         suggestions.append("Try a conversational tone.")
# #     if not suggestions:
# #         suggestions.append("General improvements recommended.")

# #     updated_copy = copy_text.replace("!", ".").strip()

# #     return {
# #         "summary": summary,
# #         "suggestions": suggestions,
# #         "refined_copy": updated_copy,
# #         "scores": scores or {}
# #     }


# from textblob import TextBlob

# def analyze_feedback(copy_text: str, feedback_text: str, scores: dict = None):
#     """
#     Analyze feedback on a generated copy and suggest improvements.

#     Args:
#         copy_text (str): The marketing copy generated earlier.
#         feedback_text (str): User's qualitative feedback.
#         scores (dict): Optional feedback metrics like tone, persona fit, etc.

#     Returns:
#         dict: Feedback summary, suggestions, and improved copy.
#     """

#     sentiment = TextBlob(copy_text).sentiment.polarity
#     feedback_sentiment = TextBlob(feedback_text).sentiment.polarity

#     tone_desc = (
#         "Positive" if sentiment > 0.2 else
#         "Negative" if sentiment < -0.2 else
#         "Neutral"
#     )

#     summary = f"Feedback suggests the need for adjustments in tone or clarity. Current tone: {tone_desc}."
  
#     suggestions = []
#     if "professional" in feedback_text.lower():
#         suggestions.append("Make the language more formal and authoritative.")
#     if "friendly" in feedback_text.lower():
#         suggestions.append("Add a conversational, approachable tone.")
#     if "shorter" in feedback_text.lower():
#         suggestions.append("Condense the message and remove filler words.")
#     if "creative" in feedback_text.lower():
#         suggestions.append("Use more imaginative or vivid expressions.")
#     if not suggestions:
#         suggestions.append("Incorporate the feedback to better align with persona tone and brand intent.")

#     refined_copy = copy_text
#     if "pushy" in feedback_text.lower() or "salesy" in feedback_text.lower():
#         refined_copy = copy_text.replace("!", ".").replace("Boost", "Enhance").replace("Buy", "Explore")

#     response = {
#         "summary": summary,
#         "suggestions": " ".join(suggestions),
#         "refined_copy": refined_copy,
#         "scores": scores or {},
#     }

#     return response

# src/copymate_ai/components/feedback.py
from typing import Dict, Any, List
from textblob import TextBlob

# Optional: uncomment and configure genai usage if you have the model available:
# import genai
# model = genai.GenerativeModel("models/gemini-2.5-flash")

def _simple_sentiment(text: str) -> float:
    try:
        return TextBlob(text).sentiment.polarity
    except Exception:
        return 0.0

def analyze_feedback(copy_text: str, feedback_text: str, scores: Dict[str, Any] = None) -> Dict[str, Any]:
    """
    Analyze feedback on a generated copy and suggest improvements.
    Returns: { summary, suggestions: List[str], refined_copy, scores }
    """

    scores = scores or {}

    # Compute basic sentiment
    copy_sentiment = _simple_sentiment(copy_text)
    feedback_sentiment = _simple_sentiment(feedback_text)

    tone_desc = (
        "Positive" if copy_sentiment > 0.2 else
        "Negative" if copy_sentiment < -0.2 else
        "Neutral"
    )

    summary = f"Feedback indicates tone/clarity adjustments may be needed. Current tone: {tone_desc} (score={copy_sentiment:.2f})."

    suggestions: List[str] = []
    lower_fb = feedback_text.lower()
    if "professional" in lower_fb or "formal" in lower_fb:
        suggestions.append("Make the language more formal and authoritative; avoid slang.")
    if "friendly" in lower_fb or "conversational" in lower_fb:
        suggestions.append("Use a warmer, conversational tone and contractions where appropriate.")
    if "shorter" in lower_fb or "concise" in lower_fb:
        suggestions.append("Shorten sentences; remove filler words and keep the core message.")
    if "creative" in lower_fb or "imaginative" in lower_fb:
        suggestions.append("Add vivid imagery or metaphors to capture attention.")
    if "call to action" in lower_fb or "cta" in lower_fb:
        suggestions.append("Add a clear call-to-action with urgency or benefit (e.g., 'Start free trial today').")
    if "jargon" in lower_fb or "technical" in lower_fb:
        suggestions.append("Remove heavy jargon or add brief clarifications for non-technical audiences.")

    if not suggestions:
        suggestions.append("Align the message with the brand persona and desired tone; tighten phrasing for clarity.")

    # Simple rule-based refinement (quick improvements)
    refined_copy = copy_text
    if "pushy" in lower_fb or "salesy" in lower_fb:
        refined_copy = refined_copy.replace("!", ".").replace("Buy", "Explore").replace("Buy now", "Learn more")
    if "shorter" in lower_fb:
        # naive sentence trim: keep first 2 sentences
        sentences = refined_copy.split(".")
        refined_copy = ". ".join([s.strip() for s in sentences[:2] if s.strip()]) + (".") if sentences else refined_copy

    # Optionally call LLM for higher-quality rewrite (uncomment when configured)
    # try:
    #     prompt = f"Rewrite the copy to address the following feedback:\n\nCopy:\n{copy_text}\n\nFeedback:\n{feedback_text}\n\nProduce:\n1) Short summary of issues\n2) 3 targeted suggestions\n3) A refined version of the copy (single improved version)\n"
    #     response = model.generate_content(prompt)
    #     llm_text = getattr(response, "text", "").strip()
    #     # parse LLM output in a simple way if available...
    #     # For now we keep the basic suggestions and replace refined_copy with the LLM output if present.
    #     if llm_text:
    #         refined_copy = llm_text
    # except Exception as e:
    #     # fall back on rule-based
    #     pass

    return {
        "summary": summary,
        "suggestions": suggestions,
        "refined_copy": refined_copy,
        "scores": {
            "copy_sentiment": copy_sentiment,
            "feedback_sentiment": feedback_sentiment,
            **scores,
        },
    }
