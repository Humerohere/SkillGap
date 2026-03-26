from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from .config import settings
from .routers import auth, data, user, analysis

app = FastAPI(title="SkillGap API")

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],  # Frontend URL
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include Routers
app.include_router(auth.router)
app.include_router(data.router)
app.include_router(user.router)
app.include_router(analysis.router)

@app.get("/")
async def root():
    return {"message": "Welcome to SkillGap API"}

@app.get("/health")
async def health_check():
    return {"status": "healthy"}