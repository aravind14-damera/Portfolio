from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List

app = FastAPI(title="My Portfolio API")

# Allow both localhost (dev) and Vercel (production) to talk to FastAPI
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# --- Data Models ---
class Project(BaseModel):
    id: int
    title: str
    description: str
    tech_stack: List[str]
    github_url: str
    live_url: str

class ContactMessage(BaseModel):
    name: str
    email: str
    message: str

# --- Mock Database ---
PROJECTS = [
    {
        "id": 1,
        "title": "E-Commerce Platform",
        "description": "A full-stack shopping app with cart management and payment integration.",
        "tech_stack": ["React", "FastAPI", "PostgreSQL"],
        "github_url": "https://github.com/yourusername/ecommerce",
        "live_url": "https://ecommerce-demo.com"
    },
    {
        "id": 2,
        "title": "Task Management Dashboard",
        "description": "Kanban-style task tracker with drag-and-drop and real-time updates.",
        "tech_stack": ["React", "Tailwind CSS", "FastAPI"],
        "github_url": "https://github.com/yourusername/task-manager",
        "live_url": "https://task-demo.com"
    },
    {
        "id": 3,
        "title": "AI Weather Assistant",
        "description": "Smart weather forecasting app that gives outfit recommendations.",
        "tech_stack": ["Python", "FastAPI", "React", "OpenAI"],
        "github_url": "https://github.com/yourusername/weather-ai",
        "live_url": "https://weather-demo.com"
    }
]

# --- API Endpoints ---
@app.get("/")
def read_root():
    return {"message": "Portfolio API is running!"}

@app.get("/api/projects", response_model=List[Project])
def get_projects():
    return PROJECTS

@app.post("/api/contact")
def submit_contact(contact: ContactMessage):
    print(f"New message from {contact.name} ({contact.email}): {contact.message}")
    return {"status": "success", "message": "Thank you! Your message has been received."}