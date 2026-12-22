from fastapi import APIRouter, Depends

from liveStatus.service import LiveStatusService
from liveStatus.repository import LiveStatusRepository
from liveStatus.models import LiveStatusPanelData
from auth.dependencies import require_page_access


router = APIRouter(dependencies=[Depends(require_page_access("/live-status"))])

service = LiveStatusService(LiveStatusRepository())


@router.get("/live-status/get-all", response_model=list[LiveStatusPanelData])
def get_live_status_data() -> list[LiveStatusPanelData]:
    return service.get_live_status_data()
