from fastapi.testclient import TestClient
from app.main import app

client = TestClient(app)

r = client.get("/")
r.raise_for_status()
print("health:", r.json())

r = client.get("/api/summary")
r.raise_for_status()
print("summary.stats.total_mentions:", r.json()["stats"]["total_mentions"]) 

r = client.get("/api/trends/mentions?days=7")
r.raise_for_status()
print("trends.series.count:", len(r.json()))

r = client.get("/api/feeds/latest")
r.raise_for_status()
print("feeds.count:", len(r.json()))

r = client.get("/api/indicators/search?q=QakBot")
r.raise_for_status()
print("indicators.total:", r.json()["total"]) 
