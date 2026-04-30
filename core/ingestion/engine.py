import uuid
from typing import List, Dict, Any
from datetime import datetime

class IngestionEngine:
    """Handles continuous ingestion and normalization of regulatory updates."""
    
    def ingest_update(self, raw_data: Dict[str, Any]) -> Dict[str, Any]:
        """Normalize raw regulatory update to standard schema."""
        return {
            "id": str(uuid.uuid4()),
            "title": raw_data.get("title", "Untitled Regulation"),
            "source": raw_data.get("source", "UNKNOWN"),
            "jurisdiction": raw_data.get("jurisdiction", "GLOBAL"),
            "status": "INGESTED",
            "raw_content": raw_data.get("content", ""),
            "ingested_at": datetime.utcnow().isoformat(),
            "version": raw_data.get("version", "1.0.0")
        }

class ClassificationEngine:
    """Categorizes and tags regulations using semantic analysis simulation."""
    
    CATEGORIES = ["DATA_PRIVACY", "FINANCIAL", "SECURITY", "OPERATIONAL", "ENVIRONMENTAL"]

    def classify(self, text: str) -> List[str]:
        tags = []
        text_lower = text.lower()
        if "privacy" in text_lower or "gdpr" in text_lower:
            tags.append("DATA_PRIVACY")
        if "bank" in text_lower or "finance" in text_lower:
            tags.append("FINANCIAL")
        if "cyber" in text_lower or "security" in text_lower:
            tags.append("SECURITY")
        
        return tags or ["GENERAL_COMPLIANCE"]

class ChangeDetectionEngine:
    """Detects updates and generates diffs between regulatory versions."""
    
    def detect_changes(self, old_version: str, new_version: str) -> Dict[str, Any]:
        has_changed = old_version != new_version
        return {
            "has_changed": has_changed,
            "old_v": old_version,
            "new_v": new_version,
            "diff_type": "MAJOR" if "2." in new_version and "1." in old_version else "MINOR"
        }

if __name__ == "__main__":
    ie = IngestionEngine()
    norm = ie.ingest_update({"title": "GDPR Update", "source": "EU", "content": "New privacy rules for AI."})
    print(f"Normalized: {norm['title']} ({norm['jurisdiction']})")
    
    ce = ClassificationEngine()
    tags = ce.classify(norm["raw_content"])
    print(f"Tags: {tags}")
