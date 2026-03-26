from typing import Optional, Annotated, List
from datetime import datetime, timezone
from pydantic import BaseModel, Field, BeforeValidator
from enum import Enum

# Helper to handle MongoDB ObjectId
PyObjectId = Annotated[str, BeforeValidator(str)]

class DifficultyLevel(str, Enum):
    BEGINNER = "Beginner"
    INTERMEDIATE = "Intermediate"
    ADVANCED = "Advanced"

class Resource(BaseModel):
    title: str
    url: str

class Skill(BaseModel):
    id: Optional[PyObjectId] = Field(alias="_id", default=None)
    name: str
    description: str
    difficulty: DifficultyLevel
    learning_time_hours: int
    resources: List[Resource] = []
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

    model_config = {
        "populate_by_name": True,
        "arbitrary_types_allowed": True
    }