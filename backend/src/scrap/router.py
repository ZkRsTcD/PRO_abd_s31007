from fastapi import APIRouter, Depends

from scrap.service import ScrapService
from scrap.repository import ScrapRepository
from scrap.models import FilterParameters, ReasonReportItem, ScrapListItem, FilterReportParameters, FilterListsData
from auth.dependencies import require_page_access

router = APIRouter(dependencies=[Depends(require_page_access("/scrap"))])

service = ScrapService(ScrapRepository())


@router.get("/scrap/filter-data", response_model=FilterListsData)
def get_filters_data() -> FilterListsData:
    return service.get_filters_data()

@router.get("/scrap/report-data", response_model=list[ReasonReportItem])
def get_report_data(filters: FilterReportParameters = Depends()) -> list[ReasonReportItem]:
    return service.get_report_data(filters)

@router.get("/scrap", response_model=list[ScrapListItem])
def get_scrap(filters: FilterParameters = Depends()) -> list[ScrapListItem]:
    return service.get_scrap_data(filters)