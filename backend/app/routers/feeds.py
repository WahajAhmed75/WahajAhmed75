from fastapi import APIRouter
from pydantic import BaseModel
from typing import List

router = APIRouter(prefix="/feeds", tags=["feeds"])

class FeedItem(BaseModel):
    id: str
    timestamp: str
    source: str
    title: str
    snippet: str
    link: str

@router.get("/latest", response_model=List[FeedItem])
async def get_latest():
    return [
        FeedItem(
            id="evt-1001",
            timestamp="2025-10-14T06:31:00Z",
            source="Onion Forum A",
            title="New ransomware builder leaked",
            snippet="User dark_owl posted a new builder supporting XFS encryption...",
            link="https://example.onion/thread/123",
        ),
        FeedItem(
            id="evt-1002",
            timestamp="2025-10-14T05:12:00Z",
            source="Market B",
            title="Access to Fortune 500 VPN for sale",
            snippet="Seller crypt0snake lists credentials for corporate VPN...",
            link="https://example.onion/listing/987",
        ),
        FeedItem(
            id="evt-1003",
            timestamp="2025-10-13T22:04:00Z",
            source="Paste Site C",
            title="Data dump announces breach of fintech",
            snippet="Alleged breach of fintech target with 1.2M records...",
            link="https://example.onion/paste/555",
        ),
    ]
