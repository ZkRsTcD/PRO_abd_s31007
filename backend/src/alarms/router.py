from fastapi import APIRouter, HTTPException, Depends

from alarms.service import AlarmsService
from alarms.repository import AlarmsRepository
from alarms.models import AlarmListItem, FilterParameters
from auth.dependencies import require_page_access


router = APIRouter(dependencies=[Depends(require_page_access("/alarms"))])

service = AlarmsService(AlarmsRepository())


@router.get("/alarms/filter-data")
def get_filters_data():
    return service.get_filters_data()

@router.get("/alarms", response_model=list[AlarmListItem])
def get_alarmReports(filters: FilterParameters = Depends()) -> list[AlarmListItem]:
    return service.get_all_alarmReports(filters)
