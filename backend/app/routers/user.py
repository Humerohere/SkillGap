from typing import Annotated
from fastapi import APIRouter, Depends, HTTPException, status
from motor.motor_asyncio import AsyncIOMotorDatabase
from bson import ObjectId

from app.database import get_db
from app.dependencies import get_current_user
from app.models.user import User
from app.schemas.user import UserResponse
from app.models.user_skill import UserSkill
from app.schemas.user_skill import UserSkillsUpdate, UserSkillsResponse

router = APIRouter(prefix="/users", tags=["users"])

@router.get("/me", response_model=UserResponse)
async def read_users_me(
    current_user: Annotated[User, Depends(get_current_user)]
):
    return current_user

@router.put("/me/skills", response_model=UserSkillsResponse)
async def update_user_skills(
    skills_update: UserSkillsUpdate,
    current_user: Annotated[User, Depends(get_current_user)],
    db: Annotated[AsyncIOMotorDatabase, Depends(get_db)]
):
    # Validate that all skill IDs exist
    if skills_update.skill_ids:
        # Convert string IDs to ObjectIds for query
        try:
            skill_object_ids = [ObjectId(sid) for sid in skills_update.skill_ids]
        except Exception:
             raise HTTPException(status_code=400, detail="Invalid skill ID format")
             
        count = await db.skills.count_documents({"_id": {"$in": skill_object_ids}})
        if count != len(skills_update.skill_ids):
            raise HTTPException(status_code=400, detail="One or more skill IDs are invalid")

    user_id = str(current_user.id)
    
    # Check if user skills document exists
    existing_skills = await db.user_skills.find_one({"user_id": user_id})
    
    if existing_skills:
        # Update existing
        await db.user_skills.update_one(
            {"user_id": user_id},
            {"$set": {"skill_ids": skills_update.skill_ids}}
        )
        updated_skills = await db.user_skills.find_one({"user_id": user_id})
    else:
        # Create new
        new_skills = UserSkill(user_id=user_id, skill_ids=skills_update.skill_ids)
        result = await db.user_skills.insert_one(new_skills.model_dump(by_alias=True, exclude={"id"}))
        updated_skills = await db.user_skills.find_one({"_id": result.inserted_id})
        
    return updated_skills

@router.get("/me/skills", response_model=UserSkillsResponse)
async def get_user_skills(
    current_user: Annotated[User, Depends(get_current_user)],
    db: Annotated[AsyncIOMotorDatabase, Depends(get_db)]
):
    user_id = str(current_user.id)
    user_skills = await db.user_skills.find_one({"user_id": user_id})
    
    if not user_skills:
        # Return empty skills if none found
        return UserSkillsResponse(user_id=user_id, skill_ids=[], updated_at=current_user.created_at)
    
    return user_skills