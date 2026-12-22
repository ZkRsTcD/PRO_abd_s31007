from fastapi import APIRouter, Depends

from stoppage.service import StoppageService
from stoppage.repository import StoppageRepository
from stoppage.models import FilterParameters, ReasonReportItem, StoppageListItem, FilterReportParameters, FilterListsData
from auth.dependencies import require_page_access


router = APIRouter(dependencies=[Depends(require_page_access("/stoppage"))])

service = StoppageService(StoppageRepository())


@router.get("/stoppage/filter-data", response_model=FilterListsData)
def get_filters_data() -> FilterListsData:
    return service.get_filters_data()

@router.get("/stoppage/report-data", response_model=list[ReasonReportItem])
def get_report_data(filters: FilterReportParameters = Depends()) -> list[ReasonReportItem]:
    return service.get_report_data(filters)

@router.get("/stoppage", response_model=list[StoppageListItem])
def get_stoppage(filters: FilterParameters = Depends()) -> list[StoppageListItem]:
    return service.get_stoppage_data(filters)
