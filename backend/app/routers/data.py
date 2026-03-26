from typing import List, Annotated
from fastapi import APIRouter, Depends, HTTPException, status
from motor.motor_asyncio import AsyncIOMotorDatabase
from bson import ObjectId

from app.database import get_db
from app.models.role import Role
from app.models.skill import Skill
from app.schemas.data import RoleResponse, SkillResponse, RoleWithSkillsResponse

router = APIRouter(prefix="/data", tags=["data"])

@router.get("/roles", response_model=List[RoleResponse])
async def get_roles(db: Annotated[AsyncIOMotorDatabase, Depends(get_db)]):
    roles = await db.roles.find().to_list(100)
    return roles

@router.get("/roles/{role_id}", response_model=RoleWithSkillsResponse)
async def get_role(role_id: str, db: Annotated[AsyncIOMotorDatabase, Depends(get_db)]):
    if not ObjectId.is_valid(role_id):
        raise HTTPException(status_code=400, detail="Invalid role ID")
    
    role = await db.roles.find_one({"_id": ObjectId(role_id)})
    if not role:
        raise HTTPException(status_code=404, detail="Role not found")
    
    # Fetch associated skills
    skills = []
    if role.get("required_skill_ids"):
        # Convert string IDs to ObjectIds
        skill_ids = [ObjectId(sid) for sid in role["required_skill_ids"] if ObjectId.is_valid(sid)]
        skills = await db.skills.find({"_id": {"$in": skill_ids}}).to_list(100)
    
    # Create response object
    return {**role, "skills": skills}

@router.get("/skills", response_model=List[SkillResponse])
async def get_skills(db: Annotated[AsyncIOMotorDatabase, Depends(get_db)]):
    skills = await db.skills.find().to_list(1000)
    return skills