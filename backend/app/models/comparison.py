from typing import Optional, Annotated, List
from datetime import datetime, timezone
from pydantic import BaseModel, Field, BeforeValidator

# Helper to handle MongoDB ObjectId
PyObjectId = Annotated[str, BeforeValidator(str)]

class HistoricalSnapshot(BaseModel):
    id: Optional[PyObjectId] = Field(alias="_id", default=None)
    comparison_id: str
    percentage_match: float
    skill_ids: List[str] # Snapshot of skills at that time
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))
    
    model_config = {
        "populate_by_name": True,
        "arbitrary_types_allowed": True
    }

class SavedComparison(BaseModel):
    id: Optional[PyObjectId] = Field(alias="_id", default=None)
    user_id: str
    role_id: str
    skill_ids: List[str] # Snapshot of skills at the time of last update
    percentage_match: float
    is_archived: bool = False
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))
    updated_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

    model_config = {
        "populate_by_name": True,
        "arbitrary_types_allowed": True
    }