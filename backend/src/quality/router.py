from fastapi import APIRouter, Depends, HTTPException

from quality.service import QualityService
from quality.repository import QualityRepository
from quality.models import FilterParameters, QualityListItem
from auth.dependencies import require_page_access

router = APIRouter(dependencies=[Depends(require_page_access("/quality"))])

service = QualityService(QualityRepository())


@router.get("/quality/filter-data")
def get_filters_data():
    return service.get_filters_data()

@router.get("/quality", response_model=list[QualityListItem])
def get_quality_inspections(filters: FilterParameters = Depends()) -> list[QualityListItem]:
    return service.get_all_inspections(filters)

@router.get("/quality/details/{quality_id}")
def get_quality_details(quality_id: int):
    try:
        return service.get_quality_details(quality_id)
    except ValueError as err:
        raise HTTPException(status_code=404, detail=str(err))
