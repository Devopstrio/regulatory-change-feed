from fastapi import APIRouter
router = APIRouter()
@router.get('/')
def get_classification():
    return {'status': 'ok', 'component': 'classification'}
