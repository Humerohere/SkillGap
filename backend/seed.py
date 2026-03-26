import asyncio
from motor.motor_asyncio import AsyncIOMotorClient
from app.config import settings
from app.models.skill import Skill, DifficultyLevel, Resource
from app.models.role import Role

async def seed_data():
    print("Starting seed process...")
    client = AsyncIOMotorClient(settings.MONGODB_URL)
    db = client[settings.DATABASE_NAME]

    # Clear existing data
    print("Clearing existing data...")
    await db.skills.delete_many({})
    await db.roles.delete_many({})

    # 1. Create Skills
    print("Seeding skills...")
    skills_data = [
        # Frontend
        {
            "name": "HTML5",
            "description": "Standard markup language for documents designed to be displayed in a web browser.",
            "difficulty": DifficultyLevel.BEGINNER,
            "learning_time_hours": 20,
            "resources": [{"title": "MDN Web Docs", "url": "https://developer.mozilla.org/en-US/docs/Web/HTML"}]
        },
        {
            "name": "CSS3",
            "description": "Style sheet language used for describing the presentation of a document written in HTML.",
            "difficulty": DifficultyLevel.BEGINNER,
            "learning_time_hours": 30,
            "resources": [{"title": "MDN Web Docs", "url": "https://developer.mozilla.org/en-US/docs/Web/CSS"}]
        },
        {
            "name": "JavaScript",
            "description": "Programming language that conforms to the ECMAScript specification.",
            "difficulty": DifficultyLevel.INTERMEDIATE,
            "learning_time_hours": 60,
            "resources": [{"title": "JavaScript.info", "url": "https://javascript.info/"}]
        },
        {
            "name": "React",
            "description": "A JavaScript library for building user interfaces.",
            "difficulty": DifficultyLevel.INTERMEDIATE,
            "learning_time_hours": 40,
            "resources": [{"title": "React Docs", "url": "https://react.dev/"}]
        },
        {
            "name": "TypeScript",
            "description": "A strict syntactical superset of JavaScript and adds optional static typing.",
            "difficulty": DifficultyLevel.INTERMEDIATE,
            "learning_time_hours": 30,
            "resources": [{"title": "TypeScript Docs", "url": "https://www.typescriptlang.org/docs/"}]
        },
        # Backend
        {
            "name": "Python",
            "description": "High-level, general-purpose programming language.",
            "difficulty": DifficultyLevel.BEGINNER,
            "learning_time_hours": 50,
            "resources": [{"title": "Python.org", "url": "https://www.python.org/"}]
        },
        {
            "name": "FastAPI",
            "description": "Modern, fast (high-performance), web framework for building APIs with Python.",
            "difficulty": DifficultyLevel.INTERMEDIATE,
            "learning_time_hours": 20,
            "resources": [{"title": "FastAPI Docs", "url": "https://fastapi.tiangolo.com/"}]
        },
        {
            "name": "MongoDB",
            "description": "Source-available cross-platform document-oriented database program.",
            "difficulty": DifficultyLevel.INTERMEDIATE,
            "learning_time_hours": 25,
            "resources": [{"title": "MongoDB University", "url": "https://learn.mongodb.com/"}]
        },
        # Design
        {
            "name": "Figma",
            "description": "Vector graphics editor and prototyping tool.",
            "difficulty": DifficultyLevel.BEGINNER,
            "learning_time_hours": 20,
            "resources": [{"title": "Figma Learn", "url": "https://help.figma.com/hc/en-us"}]
        },
        {
            "name": "UI Design Principles",
            "description": "Fundamental concepts for designing user interfaces.",
            "difficulty": DifficultyLevel.INTERMEDIATE,
            "learning_time_hours": 30,
            "resources": [{"title": "Refactoring UI", "url": "https://www.refactoringui.com/"}]
        }
    ]

    inserted_skills = {}
    for skill_data in skills_data:
        skill = Skill(**skill_data)
        # Exclude None to let DB handle defaults if any, but models handles them.
        # dump by alias to handle _id if needed, though here we insert fresh
        res = await db.skills.insert_one(skill.model_dump(by_alias=True, exclude={"id"}))
        inserted_skills[skill.name] = str(res.inserted_id)

    print(f"Inserted {len(inserted_skills)} skills.")

    # 2. Create Roles
    print("Seeding roles...")
    
    roles_data = [
        {
            "name": "Frontend Developer",
            "category": "Engineering",
            "description": "Builds the client-side of web applications.",
            "required_skill_ids": [
                inserted_skills["HTML5"],
                inserted_skills["CSS3"],
                inserted_skills["JavaScript"],
                inserted_skills["React"],
                inserted_skills["TypeScript"]
            ],
            "is_popular": True
        },
        {
            "name": "Backend Developer",
            "category": "Engineering",
            "description": "Builds the server-side logic and database integration.",
            "required_skill_ids": [
                inserted_skills["Python"],
                inserted_skills["FastAPI"],
                inserted_skills["MongoDB"],
                inserted_skills["HTML5"] # Basic understanding
            ],
            "is_popular": True
        },
        {
            "name": "UI/UX Designer",
            "category": "Design",
            "description": "Designs user interfaces and user experiences.",
            "required_skill_ids": [
                inserted_skills["Figma"],
                inserted_skills["UI Design Principles"],
                inserted_skills["HTML5"], # For understanding feasibility
                inserted_skills["CSS3"]
            ],
            "is_popular": False
        }
    ]

    for role_data in roles_data:
        role = Role(**role_data)
        await db.roles.insert_one(role.model_dump(by_alias=True, exclude={"id"}))

    print(f"Inserted {len(roles_data)} roles.")
    print("Seed complete!")
    client.close()

if __name__ == "__main__":
    asyncio.run(seed_data())