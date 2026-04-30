from fastapi import APIRouter, Body
router = APIRouter()
@router.get('/')
def list_regulations():
    return {'regulations': [{'id': 'reg-001', 'title': 'GDPR Update v2.1', 'jurisdiction': 'EU', 'impact_score': 85}]}
@router.post('/detect-changes')
def detect_changes(data: dict = Body(...)):
    return {'has_changes': True, 'diff': 'Modified Article 14 regarding AI transparency.'}
