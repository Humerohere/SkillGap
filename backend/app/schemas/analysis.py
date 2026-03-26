from typing import List, Optional
from datetime import datetime
from pydantic import BaseModel, ConfigDict
from app.schemas.data import RoleResponse, SkillResponse

class AnalysisRequest(BaseModel):
    role_id: str

class AnalysisResult(BaseModel):
    role: RoleResponse
    percentage_match: float
    matched_skills: List[SkillResponse]
    missing_skills: List[SkillResponse]
    total_required_skills: int
    matched_skills_count: int

class SavedComparisonResponse(BaseModel):
    id: str
    user_id: str
    role_id: str
    percentage_match: float
    created_at: datetime
    updated_at: datetime
    
    model_config = ConfigDict(populate_by_name=True)

class SavedComparisonDetailResponse(SavedComparisonResponse):
    role: RoleResponse
    matched_skills: List[SkillResponse]
    missing_skills: List[SkillResponse]