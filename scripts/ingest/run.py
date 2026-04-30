import sys
import argparse
from core.ingestion.engine import IngestionEngine, ClassificationEngine, ChangeDetectionEngine
from core.impact.engine import ImpactAnalysisEngine

def run_ingestion(source: str):
    # 1. Initialize Engines
    ie = IngestionEngine()
    ce = ClassificationEngine()
    de = ChangeDetectionEngine()
    ae = ImpactAnalysisEngine()
    
    # 2. Mock Regulatory Update
    print(f"--- Regulatory Intelligence Simulation ---")
    print(f"Source: {source}")
    
    raw_updates = [
        {"title": "EU AI Act Implementation v2.1", "source": "European Commission", "jurisdiction": "EU", "content": "New transparency rules for high-risk AI systems and foundation models.", "version": "2.1.0"},
        {"title": "SEC Cybersecurity Disclosure Rules", "source": "SEC", "jurisdiction": "USA", "content": "Publicly traded companies must disclose material cybersecurity incidents within 4 days.", "version": "1.0.4"}
    ]
    
    for update in raw_updates:
        print(f"\nProcessing Update: {update['title']}")
        
        # Ingest & Normalize
        norm = ie.ingest_update(update)
        print(f"[SUCCESS] Normalized: ID={norm['id']}")
        
        # Classify
        tags = ce.classify(norm["raw_content"])
        print(f"[SUCCESS] Classified Tags: {tags}")
        
        # Change Detection
        change = de.detect_changes("1.0.0", norm["version"])
        print(f"[SUCCESS] Version Change: {change['diff_type']}")
        
        # Impact Analysis
        impact = ae.analyze_impact(tags, severity="HIGH")
        print(f"[SUCCESS] Impact Score: {impact['impact_score']}")
        print(f"[SUCCESS] Affected Controls: {impact['affected_controls']}")

if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("--source", default="global")
    args = parser.parse_args()
    run_ingestion(args.source)
