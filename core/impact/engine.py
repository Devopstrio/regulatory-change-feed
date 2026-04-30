from typing import List, Dict

class ImpactAnalysisEngine:
    """Maps regulatory changes to internal controls and calculates risk."""
    
    CONTROL_MAPPING = {
        "DATA_PRIVACY": ["CTRL-SEC-01", "CTRL-PRIV-99"],
        "SECURITY": ["CTRL-INFRA-05", "CTRL-IAM-12"],
        "FINANCIAL": ["CTRL-FIN-44"]
    }

    def analyze_impact(self, tags: List[str], severity: str = "MEDIUM") -> Dict:
        affected_controls = []
        for tag in tags:
            affected_controls.extend(self.CONTROL_MAPPING.get(tag, []))
            
        score = 50
        if severity == "HIGH": score += 30
        if "DATA_PRIVACY" in tags: score += 15
        
        return {
            "affected_controls": list(set(affected_controls)),
            "impact_score": min(score, 100),
            "remediation_priority": "CRITICAL" if score > 80 else "HIGH" if score > 50 else "MEDIUM"
        }

class GovernanceWorkflow:
    """Manages review and approval lifecycles for regulatory updates."""
    
    def init_workflow(self, regulation_id: str) -> Dict:
        return {
            "reg_id": regulation_id,
            "status": "UNDER_REVIEW",
            "assignee": "COMPLIANCE_TEAM_ALPHA",
            "deadline": "2026-05-15T00:00:00Z"
        }

    def approve(self, workflow_id: str, approver: str) -> Dict:
        return {
            "workflow_id": workflow_id,
            "status": "APPROVED",
            "approved_by": approver,
            "timestamp": "2026-04-30T12:00:00Z"
        }
