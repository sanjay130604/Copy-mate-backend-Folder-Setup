# from pydantic import BaseModel
# from typing import List, Optional

# class Persona(BaseModel):
#     name: str
#     audience_type: str
#     tone: str
#     pain_points: List[str]
#     goals: List[str]
#     keywords: List[str]

# class Brand(BaseModel):
#     brand_name: str
#     tone: str
#     target_audience: str
#     core_keywords: List[str] = []
#     description: str

# class GenerateRequest(BaseModel):
#     product_name: str
#     target_audience: str
#     format: str
#     framework: str
#     revision_instruction: Optional[str] = None

# class GenerateResponse(BaseModel):
#     copy: str
#     rationale: str

# class ExplainRequest(BaseModel):
#     copy_text: str

# class ExplainResponse(BaseModel):
#     explanation: str

from pydantic import BaseModel
from typing import List, Optional

class Persona(BaseModel):
    name: str
    audience_type: str
    tone: str
    pain_points: List[str]
    goals: List[str]
    keywords: List[str]

class Brand(BaseModel):
    brand_name: str
    tone: str
    target_audience: str
    core_keywords: List[str] = []
    description: str

class GenerateRequest(BaseModel):
    product_name: str
    target_audience: str
    format: str
    framework: str
    revision_instruction: Optional[str] = None

class GenerateResponse(BaseModel):
    copy: str
    rationale: str

class ExplainRequest(BaseModel):
    copy_text: str

class ExplainResponse(BaseModel):
    explanation: str


class FeedbackRequest(BaseModel):
    copy_text: str = Field(..., description="Generated copy text to analyze and improve.")
    feedback_text: str = Field(..., description="User or team feedback about the copy.")

class FeedbackResponse(BaseModel):
    analysis: str = Field(..., description="Summary of the feedback and its implications.")
    suggestions: List[str] = Field(..., description="List of concrete improvement recommendations.")
    improved_copy: str = Field(..., description="Revised copy after applying the feedback.")
