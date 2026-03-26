from typing import Optional, Annotated, List
from datetime import datetime, timezone
from pydantic import BaseModel, Field, BeforeValidator

# Helper to handle MongoDB ObjectId
PyObjectId = Annotated[str, BeforeValidator(str)]

class Role(BaseModel):
    id: Optional[PyObjectId] = Field(alias="_id", default=None)
    name: str
    category: str
    description: str
    required_skill_ids: List[str] = [] # List of Skill IDs
    is_popular: bool = False
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

    model_config = {
        "populate_by_name": True,
        "arbitrary_types_allowed": True
    }