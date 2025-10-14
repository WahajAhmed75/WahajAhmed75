from fastapi import APIRouter, Query
from pydantic import BaseModel
from typing import List, Optional

router = APIRouter(prefix="/indicators", tags=["indicators"])

class Indicator(BaseModel):
    id: str
    type: str
    value: str
    context: Optional[str] = None
    first_seen: str
    last_seen: str
    source: str
    severity: str

class IndicatorsResponse(BaseModel):
    total: int
    items: List[Indicator]

@router.get("/search", response_model=IndicatorsResponse)
async def search_indicators(
    q: Optional[str] = Query(None, description="Free-text query"),
    type: Optional[str] = Query(None, description="Indicator type"),
    page: int = 1,
    page_size: int = 20,
):
    sample = [
        Indicator(
            id="ioc-1",
            type="malware",
            value="QakBot",
            context="Banking trojan",
            first_seen="2025-10-01T00:00:00Z",
            last_seen="2025-10-14T00:00:00Z",
            source="forum1",
            severity="high",
        ),
        Indicator(
            id="ioc-2",
            type="cve",
            value="CVE-2023-4863",
            context="Chrome WebP heap buffer overflow",
            first_seen="2025-09-20T00:00:00Z",
            last_seen="2025-10-13T00:00:00Z",
            source="paste1",
            severity="medium",
        ),
        Indicator(
            id="ioc-3",
            type="alias",
            value="zero_day_dolphin",
            context="Ransomware affiliate",
            first_seen="2025-08-07T00:00:00Z",
            last_seen="2025-10-11T00:00:00Z",
            source="market1",
            severity="critical",
        ),
    ]

    if type:
        sample = [s for s in sample if s.type == type]
    if q:
        q_lower = q.lower()
        sample = [
            s for s in sample if q_lower in s.value.lower() or (s.context and q_lower in s.context.lower())
        ]

    total = len(sample)
    start = (page - 1) * page_size
    end = start + page_size

    return IndicatorsResponse(total=total, items=sample[start:end])
