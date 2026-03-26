from typing import Annotated, List
from fastapi import APIRouter, Depends, HTTPException, status
from motor.motor_asyncio import AsyncIOMotorDatabase
from bson import ObjectId

from app.database import get_db
from app.dependencies import get_current_user
from app.models.user import User
from app.models.comparison import SavedComparison
from app.schemas.analysis import AnalysisRequest, AnalysisResult, SavedComparisonResponse, SavedComparisonDetailResponse
from app.models.skill import Skill
from app.models.role import Role

router = APIRouter(prefix="/analysis", tags=["analysis"])

@router.post("/", response_model=AnalysisResult)
async def analyze_gap(
    request: AnalysisRequest,
    current_user: Annotated[User, Depends(get_current_user)],
    db: Annotated[AsyncIOMotorDatabase, Depends(get_db)]
):
    # 1. Get Target Role
    if not ObjectId.is_valid(request.role_id):
         raise HTTPException(status_code=400, detail="Invalid role ID")
    
    role = await db.roles.find_one({"_id": ObjectId(request.role_id)})
    if not role:
        raise HTTPException(status_code=404, detail="Role not found")
    
    # 2. Get User Skills
    user_skills_doc = await db.user_skills.find_one({"user_id": str(current_user.id)})
    user_skill_ids = set(user_skills_doc["skill_ids"]) if user_skills_doc else set()
    
    # 3. Calculate Gap
    required_skill_ids = role.get("required_skill_ids", [])
    
    matched_ids = []
    missing_ids = []
    
    for sid in required_skill_ids:
        if sid in user_skill_ids:
            matched_ids.append(ObjectId(sid))
        else:
            missing_ids.append(ObjectId(sid))
            
    total_required = len(required_skill_ids)
    matched_count = len(matched_ids)
    percentage = (matched_count / total_required * 100) if total_required > 0 else 0
    
    # 4. Fetch Skill Details
    matched_skills = await db.skills.find({"_id": {"$in": matched_ids}}).to_list(100)
    missing_skills = await db.skills.find({"_id": {"$in": missing_ids}}).to_list(100)
    
    return AnalysisResult(
        role=role,
        percentage_match=percentage,
        matched_skills=matched_skills,
        missing_skills=missing_skills,
        total_required_skills=total_required,
        matched_skills_count=matched_count
    )

@router.post("/save", response_model=SavedComparisonResponse)
async def save_comparison(
    request: AnalysisRequest,
    current_user: Annotated[User, Depends(get_current_user)],
    db: Annotated[AsyncIOMotorDatabase, Depends(get_db)]
):
    # Re-calculate basic metrics to ensure data integrity
    if not ObjectId.is_valid(request.role_id):
         raise HTTPException(status_code=400, detail="Invalid role ID")
    
    role = await db.roles.find_one({"_id": ObjectId(request.role_id)})
    if not role:
        raise HTTPException(status_code=404, detail="Role not found")
        
    user_skills_doc = await db.user_skills.find_one({"user_id": str(current_user.id)})
    user_skill_ids = user_skills_doc["skill_ids"] if user_skills_doc else []
    
    # Calculate match
    required_skill_ids = role.get("required_skill_ids", [])
    matched_count = sum(1 for sid in required_skill_ids if sid in user_skill_ids)
    total_required = len(required_skill_ids)
    percentage = (matched_count / total_required * 100) if total_required > 0 else 0
    
    # Check if already exists for this role/user combo, if so update it?
    # For MVP, let's just create a new one or update if exists
    existing = await db.comparisons.find_one({
        "user_id": str(current_user.id),
        "role_id": request.role_id,
        "is_archived": False
    })
    
    if existing:
        await db.comparisons.update_one(
            {"_id": existing["_id"]},
            {
                "$set": {
                    "percentage_match": percentage,
                    "skill_ids": user_skill_ids, # Snapshot of user skills
                    "updated_at": datetime.now(timezone.utc)
                }
            }
        )
        saved_comp = await db.comparisons.find_one({"_id": existing["_id"]})
    else:
        new_comp = SavedComparison(
            user_id=str(current_user.id),
            role_id=request.role_id,
            skill_ids=user_skill_ids,
            percentage_match=percentage
        )
        result = await db.comparisons.insert_one(new_comp.model_dump(by_alias=True, exclude={"id"}))
        saved_comp = await db.comparisons.find_one({"_id": result.inserted_id})
        
    return saved_comp

@router.get("/", response_model=List[SavedComparisonResponse])
async def list_comparisons(
    current_user: Annotated[User, Depends(get_current_user)],
    db: Annotated[AsyncIOMotorDatabase, Depends(get_db)]
):
    comparisons = await db.comparisons.find({
        "user_id": str(current_user.id),
        "is_archived": False
    }).to_list(100)
    return comparisons

@router.get("/{comparison_id}", response_model=SavedComparisonDetailResponse)
async def get_comparison_detail(
    comparison_id: str,
    current_user: Annotated[User, Depends(get_current_user)],
    db: Annotated[AsyncIOMotorDatabase, Depends(get_db)]
):
    if not ObjectId.is_valid(comparison_id):
        raise HTTPException(status_code=400, detail="Invalid comparison ID")
        
    comp = await db.comparisons.find_one({
        "_id": ObjectId(comparison_id),
        "user_id": str(current_user.id)
    })
    
    if not comp:
        raise HTTPException(status_code=404, detail="Comparison not found")
        
    # Hydrate Role
    role = await db.roles.find_one({"_id": ObjectId(comp["role_id"])})
    
    # Calculate gap based on the SNAPSHOT in comp['skill_ids'] or CURRENT skills?
    # PRD says "auto-update when user adds new skills".
    # This implies we should re-calculate based on current user skills for the VIEW
    # But usually a "saved comparison" is a snapshot.
    # PRD says "Saved comparisons automatically update percentage match when user adds/removes current skills"
    # So we should use current user skills.
    
    user_skills_doc = await db.user_skills.find_one({"user_id": str(current_user.id)})
    current_user_skill_ids = set(user_skills_doc["skill_ids"]) if user_skills_doc else set()
    
    required_skill_ids = role.get("required_skill_ids", [])
    matched_ids = []
    missing_ids = []
    
    for sid in required_skill_ids:
        if sid in current_user_skill_ids:
            matched_ids.append(ObjectId(sid))
        else:
            missing_ids.append(ObjectId(sid))
            
    # Hydrate Skills
    matched_skills = await db.skills.find({"_id": {"$in": matched_ids}}).to_list(100)
    missing_skills = await db.skills.find({"_id": {"$in": missing_ids}}).to_list(100)
    
    # Update percentage in response (and maybe DB if we want to sync)
    total = len(required_skill_ids)
    matched = len(matched_ids)
    current_percentage = (matched / total * 100) if total > 0 else 0
    
    response = {
        **comp,
        "percentage_match": current_percentage, # Show current reality
        "role": role,
        "matched_skills": matched_skills,
        "missing_skills": missing_skills
    }
    
    return response