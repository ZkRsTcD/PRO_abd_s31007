from fastapi import APIRouter, HTTPException, Depends

from production.service import ProductionService
from production.repository import ProductionRepository
from production.models import FilterParameters, ProductionListItem
from auth.dependencies import require_page_access

router = APIRouter(dependencies=[Depends(require_page_access("/production"))])

service = ProductionService(ProductionRepository())

@router.get("/production/filter-data")
def get_filters_data():
    return service.get_filters_data()

@router.get("/production", response_model=list[ProductionListItem])
def get_production(filters: FilterParameters = Depends()) -> list[ProductionListItem]:
    return service.get_production(filters)


