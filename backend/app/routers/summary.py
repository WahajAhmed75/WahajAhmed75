from fastapi import APIRouter
from pydantic import BaseModel
from typing import List, Dict

router = APIRouter(tags=["summary"])

class SummaryStats(BaseModel):
    total_mentions: int
    unique_indicators: int
    sources_monitored: int
    new_alerts_24h: int

class TopItem(BaseModel):
    name: str
    count: int

class SummaryResponse(BaseModel):
    stats: SummaryStats
    top_malware: List[TopItem]
    top_cves: List[TopItem]
    top_actors: List[TopItem]

@router.get("/summary", response_model=SummaryResponse)
async def get_summary():
    # Placeholder sample data; replace with real analytics pipeline output
    data = SummaryResponse(
        stats=SummaryStats(
            total_mentions=1247,
            unique_indicators=356,
            sources_monitored=18,
            new_alerts_24h=27,
        ),
        top_malware=[
            TopItem(name="QakBot", count=92),
            TopItem(name="Emotet", count=74),
            TopItem(name="RedLine", count=63),
        ],
        top_cves=[
            TopItem(name="CVE-2024-12345", count=41),
            TopItem(name="CVE-2025-1024", count=33),
            TopItem(name="CVE-2023-4863", count=21),
        ],
        top_actors=[
            TopItem(name="zero_day_dolphin", count=17),
            TopItem(name="crypt0snake", count=14),
            TopItem(name="dark_owl", count=12),
        ],
    )
    return data
