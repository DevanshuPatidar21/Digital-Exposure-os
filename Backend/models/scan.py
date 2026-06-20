from pydantic import BaseModel
from typing import List, Dict, Any
from datetime import datetime

# Frontend jab naya scan request karega
class ScanRequest(BaseModel):
    target_url: str

# Gemini API ka output structure validate karne ke liye
class RadarItem(BaseModel):
    subject: str
    A: int
    fullMark: int = 100

class CloneRisk(BaseModel):
    level: str
    percentage: int

class ReputationLens(BaseModel):
    tags: List[str]
    summary: str

# Database me final document kaisa save hoga
class ScanDBModel(BaseModel):
    user_id: str  # Kis user ne scan kiya
    target_url: str
    timestamp: datetime
    radarData: List[RadarItem]
    cloneRisk: CloneRisk
    reputation: ReputationLens
    oversharingCount: int