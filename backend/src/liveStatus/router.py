from fastapi import APIRouter

from liveStatus.service import LiveStatusService
from liveStatus.repository import LiveStatusRepository
from liveStatus.models import LiveStatusPanelData


router = APIRouter()

service = LiveStatusService(LiveStatusRepository())


@router.get("/live-status/get-all", response_model=list[LiveStatusPanelData])
def get_live_status_data() -> list[LiveStatusPanelData]:
    return service.get_live_status_data()
