import os, time
import psycopg
from fastapi import APIRouter, HTTPException, Request
from pydantic import BaseModel, Field

router = APIRouter(prefix="/api/feedback")
recent: dict[str, list[float]] = {}

def query(sql, params=()):
    with psycopg.connect(os.environ["DATABASE_URL"]) as db:
        cur = db.execute(sql, params)
        return cur.fetchall() if cur.description else []

class Feedback(BaseModel):
    name: str = Field(min_length=1, max_length=50)
    message: str = Field(min_length=3, max_length=300)

@router.get("")
def approved():
    rows = query("select id, name, message from public.feedback where approved order by id desc")
    return [{"id": i, "name": n, "message": m} for i, n, m in rows]

@router.post("")
def add(f: Feedback, request: Request):
    ip, now = request.client.host, time.time()
    times = [t for t in recent.get(ip, []) if now - t < 3600]
    if len(times) >= 3:
        raise HTTPException(429, "Too many submissions")
    recent[ip] = times + [now]
    query("insert into public.feedback (name, message) values (%s, %s)", (f.name, f.message))
    return {"ok": True}