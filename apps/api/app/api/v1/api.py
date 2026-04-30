from fastapi import APIRouter
from app.api.v1.endpoints import (
    auth, ingestion, regulations, classification, impact, subscriptions, audit, metrics
)

api_router = APIRouter()
api_router.include_router(auth.router, prefix="/auth", tags=["auth"])
api_router.include_router(ingestion.router, prefix="/ingest", tags=["ingestion"])
api_router.include_router(regulations.router, prefix="/regulations", tags=["regulations"])
api_router.include_router(classification.router, prefix="/classify", tags=["classification"])
api_router.include_router(impact.router, prefix="/impact", tags=["impact"])
api_router.include_router(subscriptions.router, prefix="/subscribe", tags=["subscriptions"])
api_router.include_router(audit.router, prefix="/audit", tags=["audit"])
api_router.include_router(metrics.router, prefix="/metrics", tags=["metrics"])
