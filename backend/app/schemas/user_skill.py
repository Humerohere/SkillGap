from typing import List, Optional
from datetime import datetime
from pydantic import BaseModel, ConfigDict

class UserSkillsBase(BaseModel):
    skill_ids: List[str]

class UserSkillsUpdate(UserSkillsBase):
    pass

class UserSkillsResponse(UserSkillsBase):
    user_id: str
    updated_at: datetime

    model_config = ConfigDict(populate_by_name=True)