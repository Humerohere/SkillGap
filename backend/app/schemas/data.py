from typing import List, Optional
from pydantic import BaseModel, ConfigDict
from app.models.skill import DifficultyLevel, Resource

class SkillBase(BaseModel):
    name: str
    description: str
    difficulty: DifficultyLevel
    learning_time_hours: int
    resources: List[Resource]

class SkillResponse(SkillBase):
    id: str
    
    model_config = ConfigDict(populate_by_name=True)

class RoleBase(BaseModel):
    name: str
    category: str
    description: str
    required_skill_ids: List[str]
    is_popular: bool

class RoleResponse(RoleBase):
    id: str
    
    model_config = ConfigDict(populate_by_name=True)

class RoleWithSkillsResponse(RoleBase):
    id: str
    skills: List[SkillResponse]

    model_config = ConfigDict(populate_by_name=True)