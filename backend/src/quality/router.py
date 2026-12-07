from fastapi import APIRouter, Depends, HTTPException

from quality.service import QualityService
from quality.repository import QualityRepository
from quality.models import FilterParameters

router = APIRouter()

service = QualityService(QualityRepository())


@router.get("/quality/filter-data")
def get_quality_data():
    return service.get_filters_data()

@router.get("/quality")
def get_quality_inspections(filters: FilterParameters = Depends()):
    return service.get_all_inspections(filters)

@router.get("/quality/details/{quality_id}")
def get_quality_details(quality_id: int):
    try:
        return service.get_quality_details(quality_id)
    except ValueError as err:
        raise HTTPException(status_code=404, detail=str(err))
