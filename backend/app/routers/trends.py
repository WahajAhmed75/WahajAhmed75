from fastapi import APIRouter
from pydantic import BaseModel
from typing import List
from datetime import date, timedelta

router = APIRouter(prefix="/trends", tags=["trends"])

class SeriesPoint(BaseModel):
    date: date
    mentions: int

class TrendSeries(BaseModel):
    label: str
    points: List[SeriesPoint]

@router.get("/mentions", response_model=List[TrendSeries])
async def get_mentions_trend(days: int = 30):
    today = date.today()
    dates = [today - timedelta(days=i) for i in range(days)][::-1]
    baseline = [max(0, int(50 + i * 0.5)) for i in range(days)]
    malware = TrendSeries(
        label="Malware Mentions",
        points=[SeriesPoint(date=d, mentions=v) for d, v in zip(dates, baseline)],
    )
    cves = TrendSeries(
        label="CVE Mentions",
        points=[SeriesPoint(date=d, mentions=max(0, v - 15)) for d, v in zip(dates, baseline)],
    )
    breaches = TrendSeries(
        label="Breach Announcements",
        points=[SeriesPoint(date=d, mentions=max(0, v // 3)) for d, v in zip(dates, baseline)],
    )
    return [malware, cves, breaches]
