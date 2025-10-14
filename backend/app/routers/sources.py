from fastapi import APIRouter
from pydantic import BaseModel
from typing import List

router = APIRouter(prefix="/sources", tags=["sources"])

class Source(BaseModel):
    id: str
    name: str
    type: str
    status: str
    last_seen: str

@router.get("/list", response_model=List[Source])
async def list_sources():
    return [
        Source(id="forum1", name="Onion Forum A", type="forum", status="active", last_seen="2025-10-13T14:22:00Z"),
        Source(id="market1", name="Market B", type="market", status="active", last_seen="2025-10-14T02:08:00Z"),
        Source(id="paste1", name="Paste Site C", type="paste", status="paused", last_seen="2025-10-12T19:40:00Z"),
    ]
