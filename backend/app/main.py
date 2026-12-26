import json
from pathlib import Path
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from dotenv import load_dotenv
from google import genai
from google.genai import types
from pydantic import BaseModel, Field
import time
from fastapi import HTTPException, Request
import os
from typing import Literal
from app.feedback import router as feedback_router

load_dotenv()
app = FastAPI()
app.include_router(feedback_router)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[os.getenv("FRONTEND_URL", "http://localhost:3000")],
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/api/health")
def health():
    return {"status": "ok"}

@app.get("/api/profile")
def get_profile():
    path = Path(__file__).parent / "data" / "profile.json"
    return json.loads(path.read_text(encoding="utf-8"))

client = genai.Client()

class Turn(BaseModel):
    role: Literal["user", "model"]
    text: str = Field(max_length=2000)

class Question(BaseModel):
    message: str = Field(min_length=1, max_length=500)
    history: list[Turn] = Field(default_factory=list, max_length=6)

recent_requests: dict[str, list[float]] = {}

@app.post("/api/chat")
def chat(q: Question, request: Request):
    ip = request.client.host
    now = time.time()
    recent = [t for t in recent_requests.get(ip, []) if now - t < 60]
    if len(recent) >= 5:
        raise HTTPException(status_code=429, detail="Too many questions. Try again in a minute.")
    recent_requests[ip] = recent + [now]
    response = client.models.generate_content(
        model="gemini-3.5-flash-lite",
        contents=[
            types.Content(role=t.role, parts=[types.Part(text=t.text)])
            for t in q.history
        ] + [types.Content(role="user", parts=[types.Part(text=q.message)])],
        config=types.GenerateContentConfig(
            system_instruction=(
                "Answer questions about this person using only this profile. "
                f"If it isn't there, say you don't know.\n{get_profile()}"
            )
        ),
    )
    return {"reply": response.text}