from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from .routers import summary, trends, sources, indicators, feeds

app = FastAPI(title="Dark Web Threat Intelligence API", version="0.1.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(summary.router, prefix="/api")
app.include_router(trends.router, prefix="/api")
app.include_router(sources.router, prefix="/api")
app.include_router(indicators.router, prefix="/api")
app.include_router(feeds.router, prefix="/api")

@app.get("/")
def health():
    return {"status": "ok"}
